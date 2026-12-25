// Gera o PDF de um contrato, termo, aditivo ou distrato: node gerar.js <documento.json> <saida.pdf>
// Campos e regras: LEIA-ME.md. As contas moram em conferencias.js e o visual em modelo.css.
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { abrirNavegador } = require("./navegador.js");
const { lerDocumento, dinheiro, dinheiroPorExtenso, emCentavos, dataBrasileira, acharLacuna } = require("./conferencias.js");

const escapar = (texto) =>
  String(texto).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const valorCompleto = (centavos) => `${dinheiro(centavos)} (${dinheiroPorExtenso(centavos)})`;

/** Junta todos os problemas, para a pessoa corrigir de uma vez. */
function conferir(d) {
  const problemas = [];
  const exigir = (ok, texto) => ok || problemas.push(texto);
  exigir(d.titulo, "falta o titulo");
  exigir(d.partes?.length >= 2, "são precisas pelo menos duas partes");
  exigir(d.clausulas?.length, "faltam as clausulas");
  exigir(d.local, "falta o local da assinatura");
  for (const parte of d.partes ?? []) {
    exigir(parte.papel && parte.nome, "toda parte precisa de papel e nome");
    for (const [nome, documento] of [[parte.nome, parte.documento], ...(parte.representante ? [[parte.representante.nome, parte.representante.cpf]] : [])]) {
      const lido = lerDocumento(documento);
      exigir(lido.valido || d.exemplo || d.rascunho, `${nome}: ${lido.tipo} "${lido.texto}" não confere. Peça de novo à pessoa`);
      if (lido.tipo === "CNPJ") exigir(parte.representante, `${nome}: empresa precisa de representante com nome e cpf`);
    }
  }
  if (d.pagamento) {
    const { total, parcelas = [] } = d.pagamento;
    exigir(total > 0, "falta pagamento.total");
    exigir(parcelas.length, "falta pagamento.parcelas");
    const somado = parcelas.reduce((s, p) => s + emCentavos(p.valor), 0);
    exigir(somado === emCentavos(total), `as parcelas somam ${dinheiro(somado)}, e o total é ${dinheiro(emCentavos(total))}`);
    for (const p of parcelas) {
      exigir(p.data || p.quando, "cada parcela precisa de data ou quando");
      if (p.data) try { dataBrasileira(p.data); } catch (erro) { problemas.push(erro.message); }
    }
    const datas = parcelas.flatMap((p) => p.data ?? []);
    exigir(datas.join() === [...datas].sort().join(), "as datas das parcelas estão fora de ordem");
  }
  return problemas;
}

/** Troca {{total}}, {{valor:50}}, {{data:2027-02-10}} e {{clausula:Pagamento}} pelo texto conferido. */
function preencher(texto, d) {
  return texto.replace(/\{\{(\w+)(?::([^}]+))?\}\}/g, (marca, campo, alvo) => {
    if (campo === "total" && d.pagamento) return valorCompleto(emCentavos(d.pagamento.total));
    if (campo === "valor" && Number(alvo) > 0) return valorCompleto(emCentavos(Number(alvo)));
    if (campo === "data" && alvo) return dataBrasileira(alvo);
    if (campo === "clausula") {
      const n = d.clausulas.findIndex((c) => c.titulo === alvo);
      if (n >= 0) return `cláusula ${n + 1}ª`;
    }
    throw new Error(`não sei preencher ${marca}`);
  });
}

function tabelaDeParcelas({ parcelas }) {
  const linhas = parcelas.map((p, i) => {
    const quando = [p.data && dataBrasileira(p.data), p.quando].filter(Boolean).join(", ");
    return `<tr><td>${i + 1}ª</td><td>${escapar(quando)}</td><td>${dinheiro(emCentavos(p.valor))}</td></tr>`;
  });
  return `<table><thead><tr><th>Parcela</th><th>Vencimento</th><th>Valor</th></tr></thead><tbody>${linhas.join("")}</tbody></table>`;
}

function qualificar(parte) {
  const doc = lerDocumento(parte.documento);
  const representante = parte.representante && `representada por ${parte.representante.nome}, CPF ${lerDocumento(parte.representante.cpf).texto}`;
  const dados = [parte.qualificacao, `${doc.tipo} ${doc.texto}`, parte.endereco && `com endereço em ${parte.endereco}`, parte.contato, representante];
  return `<p><b>${escapar(parte.papel)}:</b> <strong>${escapar(parte.nome)}</strong>, ${escapar(dados.filter(Boolean).join(", "))}.</p>`;
}

function montar(d) {
  const texto = (bruto) => {
    const pronto = preencher(bruto, d);
    const lacuna = acharLacuna(pronto);
    if (lacuna && !d.rascunho) throw new Error(`sobrou "${lacuna}" em: ${pronto.slice(0, 90)}`);
    return escapar(pronto).replace(/\[[^\]]*\]/g, "<mark>$&</mark>");
  };
  const item = (it, numero) => {
    if (it === "{{parcelas}}") return tabelaDeParcelas(d.pagamento);
    const { texto: corpo, lista } = typeof it === "string" ? { texto: it } : it;
    const subitens = lista ? `<ul>${lista.map((l) => `<li>${texto(l)}</li>`).join("")}</ul>` : "";
    return `<div class="item"><span>${numero}</span><div><p>${texto(corpo)}</p>${subitens}</div></div>`;
  };
  const bloco = (titulo, itens, prefixo) => {
    let n = 0;
    const corpo = itens.map((it) => item(it, it === "{{parcelas}}" ? "" : `${prefixo}.${++n}`));
    // O título nunca fica sozinho no fim da página.
    return `<section><div class="junto"><h2>${escapar(titulo)}</h2>${corpo[0]}</div>${corpo.slice(1).join("")}</section>`;
  };
  const clausulas = d.clausulas.map((c, i) => bloco(`Cláusula ${i + 1}ª. ${c.titulo}`, c.itens, i + 1));
  const anexos = (d.anexos ?? []).map((a, i) => `<div class="anexo">${bloco(`Anexo ${i + 1}. ${a.titulo}`, a.itens, `A${i + 1}`)}</div>`);
  const assina = (nome, linha) => `<div class="assina"><b>${escapar(nome)}</b><span>${escapar(linha)}</span></div>`;
  const assinaturas = d.partes.map((p) =>
    p.representante
      ? assina(p.representante.nome, `CPF ${lerDocumento(p.representante.cpf).texto}, por ${p.nome} (${p.papel})`)
      : assina(p.nome, `${lerDocumento(p.documento).tipo} ${lerDocumento(p.documento).texto} (${p.papel})`),
  );
  const testemunhas = Array.from({ length: d.testemunhas ?? 0 }, (_, i) => assina(`Testemunha ${i + 1}`, "Nome e CPF:"));
  const aviso = d.exemplo ? "Exemplo fictício" : d.rascunho ? "Rascunho para revisão, não assinar" : "";
  const fonte = pathToFileURL(path.join(__dirname, "fontes", "garamond.woff2")).href;
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>${escapar(d.titulo)}</title>
<style>@font-face{font-family:Garamond;src:url("${fonte}") format("woff2");font-weight:400 800}${fs.readFileSync(path.join(__dirname, "modelo.css"), "utf8")}</style></head><body>
${aviso ? `<p class="aviso">${aviso}</p>` : ""}<h1>${escapar(d.titulo)}</h1>
<div class="partes">${d.partes.map(qualificar).join("")}</div>
${d.abertura ? `<p class="abertura">${texto(d.abertura)}</p>` : ""}
${clausulas.join("")}
<div class="fecho"><p>${texto(d.fecho ?? "E, por estarem de acordo, as partes assinam este documento.")}</p>
<p>${escapar(d.local)}, ${d.data ? dataBrasileira(d.data) : "na data da última assinatura eletrônica"}.</p>
<div class="assinaturas">${[...assinaturas, ...testemunhas].join("")}</div></div>
${anexos.join("")}</body></html>`;
}

async function main() {
  const [entrada, saida] = process.argv.slice(2);
  if (!entrada || !saida) throw new Error("uso: node gerar.js <documento.json> <saida.pdf>");
  const d = JSON.parse(fs.readFileSync(entrada, "utf8"));
  const problemas = conferir(d);
  if (problemas.length) throw new Error(`Antes de gerar, corrija:\n- ${problemas.join("\n- ")}`);
  const html = montar(d);
  const navegador = await abrirNavegador();
  // O arquivo temporário deixa a fonte local carregar; o texto do contrato não fica no disco.
  const temporario = `${path.resolve(saida)}.html`;
  try {
    fs.writeFileSync(temporario, html);
    const pagina = await navegador.newPage();
    await pagina.goto(pathToFileURL(temporario).href, { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.pdf({
      path: saida,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;margin:0 22mm;font:8pt serif;color:#555;display:flex;justify-content:space-between"><span>${escapar(d.titulo)}</span><span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`,
      margin: { top: "20mm", bottom: "22mm", left: "22mm", right: "22mm" },
    });
    console.log(saida);
  } finally {
    await navegador.close();
    fs.rmSync(temporario, { force: true });
  }
}

main().catch((erro) => {
  console.error(erro.message);
  process.exitCode = 1;
});
