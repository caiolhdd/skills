// Cada skill funciona sozinha, por isso leva uma cópia dos scripts comuns.
// Uso: node .github/ferramentas/sincronizar.mjs            copia de .github/comum/ para as skills
//      node .github/ferramentas/sincronizar.mjs --conferir   falha se alguma cópia estiver diferente
import { copyFileSync, existsSync, readFileSync } from 'node:fs';

const DESTINOS = {
  'navegador.js': [
    'carrossel-instagram/scripts',
    'proposta-comercial-pdf/modelo',
    'reel-de-portfolio/scripts',
    'reel-de-servico/scripts',
    'video-animado-infantil/scripts',
    'video-letra-telao/scripts',
    'video-tour-do-site/scripts',
  ],
  'gravar-cena.js': ['reel-de-servico/scripts', 'video-animado-infantil/scripts'],
  'narrar.py': ['narracao-elevenlabs/scripts', 'reel-de-portfolio/scripts'],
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
