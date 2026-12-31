// Confere o que quebraria a instalação ou exporia dado de alguém. Uso: node .github/ferramentas/conferir.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const erros = [];
const arquivos = (pasta) => readdirSync(pasta, { withFileTypes: true }).flatMap((e) => {
  if (['.git', 'node_modules', '__pycache__'].includes(e.name)) return [];
  return e.isDirectory() ? arquivos(join(pasta, e.name)) : [join(pasta, e.name)];
});
const skills = readdirSync('.').filter((p) => existsSync(join(p, 'SKILL.md')));
const plugin = JSON.parse(readFileSync('.claude-plugin/plugin.json', 'utf8'));
const readmes = ['README.md', 'README.pt-BR.md'].map((nome) => [nome, readFileSync(nome, 'utf8')]);

if (plugin.skills.slice().sort().join() !== skills.map((s) => `./${s}`).sort().join()) erros.push('plugin.json: a lista de skills não bate com as pastas');
for (const skill of skills) {
  const texto = readFileSync(join(skill, 'SKILL.md'), 'utf8');
  const [, nome] = texto.match(/^name: (.+)$/m) ?? [];
  const [, descricao = ''] = texto.match(/^description: "(.+)"$/m) ?? [];
  if (nome !== skill) erros.push(`${skill}: o nome no SKILL.md é "${nome}"`);
  if (!descricao || descricao.length > 200) erros.push(`${skill}: descrição com ${descricao.length} caracteres (de 1 a 200)`);
  if (!existsSync(join(skill, 'README.md'))) erros.push(`${skill}: falta o README.md`);
  for (const [nome, readme] of readmes) if (!readme.includes(`(${skill}/)`)) erros.push(`${skill}: falta na tabela do ${nome}`);
}

const PROIBIDO = [[/\bsk_[a-z0-9]{20,}/i, 'parece uma chave de API'], [/\/mnt\/|\/home\/\w/, 'caminho de uma máquina']];
for (const arquivo of arquivos('.')) {
  if (/\.(js|mjs)$/.test(arquivo)) execFileSync(process.execPath, ['--check', arquivo], { stdio: 'inherit' });
  if (!/\.(md|js|mjs|py|json|html|css|yml)$/.test(arquivo) || arquivo.endsWith('conferir.mjs')) continue;
  const texto = readFileSync(arquivo, 'utf8');
  for (const [padrao, motivo] of PROIBIDO) if (padrao.test(texto)) erros.push(`${arquivo}: ${motivo}`);
  if (!arquivo.endsWith('.md')) continue;
  for (const [, link] of texto.matchAll(/\]\((?!https?:|#)([^)\s]+)\)/g)) {
    if (!existsSync(join(dirname(arquivo), link.split('#')[0]))) erros.push(`${arquivo}: link quebrado para ${link}`);
  }
}

if (erros.length) {
  console.error(erros.join('\n'));
  process.exitCode = 1;
} else console.log(`${skills.length} skills conferidas.`);
