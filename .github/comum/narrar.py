"""Narração com a ElevenLabs, numa tomada só e com um arquivo por fala. Só usa a biblioteca padrão do Python 3.9+.

  python3 narrar.py conta                                     confere a chave e mostra o saldo
  python3 narrar.py vozes [--busca "feminina brasileira"]     lista as vozes da conta
  python3 narrar.py amostras <pasta> --vozes A,B --texto "…"  a mesma frase em cada voz
  python3 narrar.py gerar <fala.txt|roteiro.json> <pasta> [--voz A] [--tomadas 2]
  python3 narrar.py cortar <audio> <fala.txt|roteiro.json> <pasta>   sem chave: divide um áudio pronto pelas pausas
  python3 narrar.py legenda <pasta> <saida.srt> [--letras 42] legenda sincronizada com a tomada.mp3 (não usa créditos)
  python3 narrar.py conferir <audio>                          transcreve, para comparar com o texto

fala.txt: uma fala por bloco, com uma linha em branco entre elas.
Saída de gerar: tomada.mp3, tempos.json, f0.wav, f1.wav… e duracoes.json. Dividir em falas precisa do ffmpeg.
Com --tomadas 2, cada leitura sai numa subpasta (pasta/1, pasta/2), para escolher. Cada uma gasta créditos.
A chave vem da variável de ambiente ELEVENLABS_API_KEY e nunca é impressa.

Cópia de .github/comum/narrar.py: mude lá e rode `node .github/ferramentas/sincronizar.mjs`.
"""
import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import textwrap
import urllib.error
import urllib.request
import uuid
from pathlib import Path

API = "https://api.elevenlabs.io"
MODELO = "eleven_v4"
MODELO_TRANSCRICAO = "scribe_v2"
APARA = "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.04,afade=t=in:d=0.01"
SEM_CHAVE = """Falta a chave da ElevenLabs.
  1. Crie em https://elevenlabs.io/app/settings/api-keys, com acesso a Text to Speech, Speech to Text e Voices.
  2. Guarde na variável de ambiente ELEVENLABS_API_KEY. Não cole a chave na conversa."""
SEM_REDE = """Não consegui chegar em api.elevenlabs.io: {motivo}
Libere esse endereço na rede do ambiente, ou gere o áudio no site da ElevenLabs e use `narrar.py cortar`."""


def chamar(caminho, corpo=None, tipo="application/json"):
    cabecalhos = {"Content-Type": tipo}
    # Sem a variável, o pedido segue sem chave: há ambientes que a acrescentam por fora do código.
    chave = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if chave:
        cabecalhos["xi-api-key"] = chave
    dados = json.dumps(corpo).encode() if isinstance(corpo, dict) else corpo
    try:
        with urllib.request.urlopen(urllib.request.Request(API + caminho, dados, cabecalhos), timeout=180) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as erro:
        detalhe = erro.read().decode("utf-8", "replace")[:400]
        if erro.code == 401 and not chave:
            sys.exit(SEM_CHAVE)
        sys.exit(f"A ElevenLabs respondeu {erro.code}: {detalhe}")
    except urllib.error.URLError as erro:
        sys.exit(SEM_REDE.format(motivo=erro.reason))


def ler_falas(arquivo):
    """Devolve as falas e os ajustes de voz de um .txt ou do roteiro de um reel."""
    texto = Path(arquivo).read_text(encoding="utf-8")
    if Path(arquivo).suffix == ".json":
        r = json.loads(texto)
        return [r["abertura"]["fala"], *(c["fala"] for c in r["cenas"]), r["final"]["fala"]], r.get("voz", {})
    falas = [b.strip() for b in re.split(r"\n\s*\n", texto) if b.strip()]
    if not falas:
        sys.exit("O arquivo de fala está vazio.")
    return falas, {}


def gerar_audio(texto, voz, args):
    corpo = {"text": texto, "model_id": args.modelo, "language_code": args.idioma,
             "voice_settings": {"stability": args.estabilidade}}
    return chamar(f"/v1/text-to-speech/{voz}/with-timestamps?output_format=mp3_44100_128", corpo)


def exigir_ffmpeg():
    if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
        sys.exit("Falta o ffmpeg para dividir o áudio. macOS: brew install ffmpeg. "
                 "Ubuntu: sudo apt install ffmpeg. Windows: winget install ffmpeg.")


def duracao(arquivo):
    saida = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(arquivo)])
    return float(saida)


def dividir(audio, cortes, pasta):
    """Um wav por fala, sem o silêncio das pontas."""
    duracoes = []
    for n, (de, ate) in enumerate(zip(cortes, cortes[1:])):
        wav = pasta / f"f{n}.wav"
        filtro = f"atrim={de}:{ate},asetpts=PTS-STARTPTS,{APARA},areverse,{APARA},areverse"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(audio), "-af", filtro, "-ar", "44100", "-ac", "1", str(wav)], check=True)
        duracoes.append(round(duracao(wav), 3))
    (pasta / "duracoes.json").write_text(json.dumps(duracoes), encoding="utf-8")
    print(f"{len(duracoes)} falas em {pasta}: {duracoes}")


def cortes_pelos_tempos(falas, alinhamento):
    """Corta no meio da pausa entre o fim de uma fala e o começo da outra."""
    texto = "".join(alinhamento["characters"])
    ini, fim = alinhamento["character_start_times_seconds"], alinhamento["character_end_times_seconds"]
    trechos, i = [], 0
    for fala in falas:
        k = texto.index(fala, i)
        i = k + len(fala)
        trechos.append((ini[k], fim[i - 1]))
    return [0, *((a[1] + b[0]) / 2 for a, b in zip(trechos, trechos[1:])), trechos[-1][1] + 1]


def cortes_pelas_pausas(audio, quantas):
    """Sem os tempos, as pausas mais longas são as trocas de fala."""
    r = subprocess.run(["ffmpeg", "-i", str(audio), "-af", "silencedetect=noise=-38dB:d=0.18", "-f", "null", "-"],
                       capture_output=True, text=True)
    ini = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", r.stderr)]
    fim = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    total = duracao(audio)
    meio = [(b - a, (a + b) / 2) for a, b in zip(ini, fim) if a > 0.1 and b < total - 0.1]
    if len(meio) < quantas - 1:
        sys.exit(f"Achei {len(meio)} pausas para {quantas} falas. Gere o áudio com pausas maiores entre elas.")
    return [0, *sorted(m for _, m in sorted(meio, reverse=True)[: quantas - 1]), total]


def conta(_):
    r = chamar("/v1/user/subscription")
    print(f"Chave ok. Plano {r['tier']}: {r['character_limit'] - r['character_count']} de {r['character_limit']} créditos livres.")


# A ElevenLabs descreve as vozes em inglês; aqui a busca também aceita português.
ROTULOS = {
    "feminina": "female", "mulher": "female", "masculina": "male", "homem": "male",
    "jovem": "young", "adulta": "middle_aged", "idosa": "old",
    "brasileira": "brazilian", "brasileiro": "brazilian", "calma": "calm", "casual": "casual",
}


def combina(palavra, nome, rotulos):
    rotulo = ROTULOS.get(palavra, palavra)
    return rotulo in rotulos or palavra in nome.lower()


def vozes(args):
    achou = False
    for v in chamar("/v1/voices")["voices"]:
        rotulos = [str(x).lower() for x in (v.get("labels") or {}).values()]
        if all(combina(palavra, v["name"], rotulos) for palavra in (args.busca or "").lower().split()):
            print(f"{v['voice_id']}  {v['name']}  ({', '.join(rotulos)})")
            achou = True
    if not achou:
        print("Nenhuma voz com essa busca. Sem --busca, saem todas.")


def amostras(args):
    pasta = Path(args.pasta)
    pasta.mkdir(parents=True, exist_ok=True)
    for voz in args.vozes.split(","):
        saida = pasta / f"amostra-{voz.strip()}.mp3"
        saida.write_bytes(base64.b64decode(gerar_audio(args.texto, voz.strip(), args)["audio_base64"]))
        print(saida)


def gerar(args):
    falas, do_roteiro = ler_falas(args.arquivo)
    voz = args.voz or do_roteiro.get("id")
    if not voz:
        sys.exit("Diga a voz com --voz (veja os ids em `narrar.py vozes`).")
    args.modelo = do_roteiro.get("modelo", args.modelo)
    args.idioma = do_roteiro.get("idioma", args.idioma)
    args.estabilidade = do_roteiro.get("estabilidade", args.estabilidade)
    exigir_ffmpeg()
    if args.tomadas < 1:
        sys.exit("--tomadas precisa ser 1 ou mais.")
    for n in range(1, args.tomadas + 1):
        gravar_tomada(falas, voz, args, Path(args.pasta) / str(n) if args.tomadas > 1 else Path(args.pasta))


def gravar_tomada(falas, voz, args, pasta):
    pasta.mkdir(parents=True, exist_ok=True)
    r = gerar_audio("\n\n".join(falas), voz, args)
    (pasta / "tomada.mp3").write_bytes(base64.b64decode(r["audio_base64"]))
    (pasta / "tempos.json").write_text(json.dumps(r["alignment"], ensure_ascii=False), encoding="utf-8")
    dividir(pasta / "tomada.mp3", cortes_pelos_tempos(falas, r["alignment"]), pasta)


def cortar(args):
    exigir_ffmpeg()
    falas, _ = ler_falas(args.arquivo)
    pasta = Path(args.pasta)
    pasta.mkdir(parents=True, exist_ok=True)
    dividir(args.audio, cortes_pelas_pausas(args.audio, len(falas)), pasta)


def palavras_com_tempo(alinhamento):
    """Junta as letras em palavras: (texto, começo, fim, termina a fala)."""
    letras = zip(alinhamento["characters"], alinhamento["character_start_times_seconds"], alinhamento["character_end_times_seconds"])
    palavras, atual, marcacao = [], None, False
    for letra, ini, fim in letras:
        # O que vem entre colchetes, como [pausa], orienta a voz e não é falado.
        if letra in "[]":
            marcacao = letra == "["
        elif letra.isspace():
            if atual:
                palavras.append(atual)
            atual = None
            if letra == "\n" and palavras:
                palavras[-1][3] = True
        elif not marcacao:
            atual = [atual[0] + letra, atual[1], fim, False] if atual else [letra, ini, fim, False]
    return palavras + ([atual] if atual else [])


def blocos_de_legenda(palavras, letras):
    """Até duas linhas por bloco; troca no fim da frase, da fala ou quando enche."""
    blocos, atual = [], []
    for n, palavra in enumerate(palavras):
        atual.append(palavra)
        texto = " ".join(p[0] for p in atual)
        proxima = palavras[n + 1][0] if n + 1 < len(palavras) else ""
        cheio = len(textwrap.wrap(f"{texto} {proxima}", letras)) > 2
        if palavra[3] or cheio or not proxima or re.search(r"[.!?…]$", palavra[0]):
            blocos.append((atual[0][1], atual[-1][2], textwrap.wrap(texto, letras)))
            atual = []
    return blocos


def relogio(segundos):
    ms = round(segundos * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


def legenda(args):
    tempos = Path(args.pasta) / "tempos.json"
    if not tempos.exists():
        sys.exit(f"Falta {tempos}, que sai de `narrar.py gerar`. Áudio cortado pelas pausas não tem o tempo das palavras.")
    blocos = blocos_de_legenda(palavras_com_tempo(json.loads(tempos.read_text(encoding="utf-8"))), args.letras)
    Path(args.saida).write_text("\n".join(
        f"{n}\n{relogio(ini)} --> {relogio(fim)}\n" + "\n".join(linhas) + "\n" for n, (ini, fim, linhas) in enumerate(blocos, 1)
    ), encoding="utf-8")
    print(f"{len(blocos)} legendas em {args.saida}")


def conferir(args):
    audio, limite = Path(args.audio), uuid.uuid4().hex
    campos = {"model_id": MODELO_TRANSCRICAO, "language_code": args.idioma}
    corpo = b"".join(f'--{limite}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in campos.items())
    corpo += f'--{limite}\r\nContent-Disposition: form-data; name="file"; filename="audio{audio.suffix}"\r\nContent-Type: application/octet-stream\r\n\r\n'.encode()
    corpo += audio.read_bytes() + f"\r\n--{limite}--\r\n".encode()
    r = chamar("/v1/speech-to-text", corpo, f"multipart/form-data; boundary={limite}")
    print(r["text"])
    print("\n" + "  ".join(f"{p['start']:.1f}s {p['text']}" for p in r["words"] if p["type"] == "word"))


def main():
    p = argparse.ArgumentParser(description="Narração com a ElevenLabs")
    comum = argparse.ArgumentParser(add_help=False)
    comum.add_argument("--modelo", default=MODELO)
    comum.add_argument("--idioma", default="pt")
    comum.add_argument("--estabilidade", type=float, default=0.5)
    s = p.add_subparsers(dest="comando", required=True)
    s.add_parser("conta").set_defaults(fazer=conta)
    c = s.add_parser("vozes"); c.add_argument("--busca"); c.set_defaults(fazer=vozes)
    c = s.add_parser("amostras", parents=[comum]); c.add_argument("pasta"); c.add_argument("--vozes", required=True)
    c.add_argument("--texto", required=True); c.set_defaults(fazer=amostras)
    c = s.add_parser("gerar", parents=[comum]); c.add_argument("arquivo"); c.add_argument("pasta"); c.add_argument("--voz")
    c.add_argument("--tomadas", type=int, default=1); c.set_defaults(fazer=gerar)
    c = s.add_parser("cortar"); c.add_argument("audio"); c.add_argument("arquivo"); c.add_argument("pasta"); c.set_defaults(fazer=cortar)
    c = s.add_parser("legenda"); c.add_argument("pasta"); c.add_argument("saida"); c.add_argument("--letras", type=int, default=42); c.set_defaults(fazer=legenda)
    c = s.add_parser("conferir", parents=[comum]); c.add_argument("audio"); c.set_defaults(fazer=conferir)
    args = p.parse_args()
    args.fazer(args)


if __name__ == "__main__":
    main()
