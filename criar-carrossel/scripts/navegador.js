// Acha o Playwright onde ele estiver e abre o navegador da máquina.
// Cópia de .github/comum/navegador.js: mude lá e rode `node .github/ferramentas/sincronizar.mjs`.
const { execSync } = require('node:child_process');
const { createRequire } = require('node:module');
const { join } = require('node:path');

const FALTA_PLAYWRIGHT = 'Falta o Playwright. Na pasta do seu trabalho, rode: npm install playwright && npx playwright install chromium';
const FALTA_NAVEGADOR = 'Nenhum navegador encontrado. Rode: npx playwright install chromium (ou instale o Google Chrome)';

function acharPlaywright() {
  const lugares = [
    () => require,
    () => createRequire(join(process.cwd(), 'x.js')),
    () => createRequire(join(execSync('npm root -g', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(), 'x.js')),
  ];
  for (const lugar of lugares) {
    for (const pacote of ['playwright', 'playwright-core']) {
      try {
        return lugar()(pacote);
      } catch (erro) {
        if (erro.code !== 'MODULE_NOT_FOUND' && !('status' in erro)) throw erro;
      }
    }
  }
  throw new Error(FALTA_PLAYWRIGHT);
}

async function abrirNavegador() {
  const { chromium } = acharPlaywright();
  const falhas = [];
  // O Chromium do Playwright primeiro; sem ele, o Chrome ou o Edge já instalados.
  for (const channel of [undefined, 'chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel });
    } catch (erro) {
      falhas.push(erro.message.split('\n')[0]);
    }
  }
  throw new Error(`${FALTA_NAVEGADOR}\n${falhas.join('\n')}`);
}

module.exports = { abrirNavegador };
