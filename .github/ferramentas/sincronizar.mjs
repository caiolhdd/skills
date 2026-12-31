// Cada skill funciona sozinha, por isso leva uma cópia dos scripts comuns.
// Uso: node .github/ferramentas/sincronizar.mjs            copia de .github/comum/ para as skills
//      node .github/ferramentas/sincronizar.mjs --conferir   falha se alguma cópia estiver diferente
import { copyFileSync, existsSync, readFileSync } from 'node:fs';

const DESTINOS = {
  'navegador.js': [
    'criar-carrossel/scripts',
    'criar-contrato/modelo',
    'criar-orcamento/modelo',
    'criar-reel-de-sites/scripts',
    'criar-reel-de-servico/scripts',
    'criar-video-infantil/scripts',
    'criar-letra-no-telao/scripts',
    'gravar-site/scripts',
  ],
  'proteger-navegacao.js': ['criar-reel-de-sites/scripts', 'gravar-site/scripts'],
  'gravar-cena.js': ['criar-reel-de-servico/scripts', 'criar-video-infantil/scripts'],
  'antes-de-criar.md': ['atualizar-portfolio', 'criar-carrossel', 'criar-orcamento', 'criar-reel-de-servico', 'criar-reel-de-sites'],
  'revisar-texto.md': ['atualizar-portfolio', 'criar-carrossel', 'criar-narracao', 'criar-orcamento', 'criar-reel-de-servico', 'criar-reel-de-sites'],
  'narrar.py': ['criar-narracao/scripts', 'criar-reel-de-sites/scripts'],
};

const conferir = process.argv.includes('--conferir');
let diferentes = 0;
for (const [arquivo, pastas] of Object.entries(DESTINOS)) {
  const origem = `.github/comum/${arquivo}`;
  for (const pasta of pastas) {
    const destino = `${pasta}/${arquivo}`;
    if (!conferir) copyFileSync(origem, destino);
    else if (!existsSync(destino) || !readFileSync(origem).equals(readFileSync(destino))) {
      console.error(`${destino} está diferente de ${origem}`);
      diferentes++;
    }
  }
}
if (diferentes) process.exitCode = 1;
else console.log(conferir ? 'Cópias em dia.' : 'Cópias atualizadas.');
