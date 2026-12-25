// Gera o PDF de um orçamento: node gerar.js <pasta com orcamento.json>
// Uso, campos e regras: LEIA-ME.md. O visual mora em modelo.css.
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { abrirNavegador } = require("./navegador.js");

const MODELO = __dirname;
const FONTES = [
  ["Montserrat", "montserrat-latin", "500 800"],
  ["Playfair Display", "playfair", "400 900"],
  ["Playfair Display", "playfair-italico", "400 900", "italic"],
  ["Poppins", "poppins-400", "400"],
  ["Poppins", "poppins-500", "500"],
  ["Poppins", "poppins-600", "600 700"],
  ["Cinzel", "cinzel", "400 900"],
  ["Garamond", "garamond", "400 800"],
  ["Garamond", "garamond-italico", "400 800", "italic"],
];

const lerJson = (arquivo) => JSON.parse(fs.readFileSync(arquivo, "utf8"));
const url = (...partes) => pathToFileURL(path.join(...partes)).href;
const escapar = (texto) =>
  String(texto).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/** Texto do JSON; *trecho* vira o realce da marca. */
const rico = (texto) => escapar(texto).replace(/\*(.+?)\*/g, "<mark>$1</mark>");

/** Contas em centavos, para a parcela nunca sair arredondada errada. */
const dinheiro = (centavos, moeda) =>
  (centavos / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: moeda,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: centavos % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  });
const centavos = (valor) => Math.round(valor * 100);

function parcelamento(total, parcelas, valor) {
  if (total % parcelas) throw new Error(`${valor(total)} não divide certo em ${parcelas}x`);
  return parcelas > 1 ? `${parcelas}x de ${valor(total / parcelas)}` : "à vista";
}

/** Uma linha por serviço e, se houver domínio, por prazo. O domínio incluso já está no valor
 *  do serviço; os outros prazos somam só a diferença. */
function linhasDePreco({ servicos, dominio, moeda }) {
  const valor = (total) => dinheiro(total, moeda);
  if (!dominio)
    return servicos.map((s) => {
      const total = centavos(s.valor);
      return { nome: s.nome, total: valor(total), parcelas: parcelamento(total, s.parcelas ?? 1, valor) };
    });
  const incluso = dominio.opcoes.find((d) => d.incluso);
  return servicos.flatMap((s) =>
    dominio.opcoes.map((d) => {
      const adicional = centavos(d.valor) - centavos(incluso.valor);
      const total = centavos(s.valor) + adicional;
      const prazo = `${d.anos} ${d.anos > 1 ? "anos" : "ano"}`;
      return {
        nome: s.nome,
        dominio: adicional ? `${prazo}, acréscimo de ${valor(adicional)}` : `${prazo}, incluso`,
        total: valor(total),
        parcelas: parcelamento(total, s.parcelas ?? 1, valor),
      };
    }),
  );
}

function validar(o, pasta) {
  const exigir = (ok, campo) => {
    if (!ok) throw new Error(`orcamento.json: falta ${campo}`);
  };
  for (const campo of ["cliente", "data", "arquivo"]) exigir(o[campo], campo);
  exigir(o.empresa?.nome, "empresa.nome");
  exigir(o.whatsapp?.numero && o.whatsapp.exibicao, "whatsapp (numero e exibicao)");
  if (o.empresa.logo) exigir(fs.existsSync(path.join(pasta, o.empresa.logo)), `o logo ${o.empresa.logo}`);
  exigir(/^[A-Z]{3}$/.test(o.moeda), "moeda com o código de três letras, como BRL ou EUR");
  exigir(o.titulo && o.objeto, "titulo ou objeto");
  if (o.tela) {
    exigir(o.tela.imagem && o.tela.legenda, "imagem ou legenda em tela");
    exigir(fs.existsSync(path.join(pasta, o.tela.imagem)), `a imagem ${o.tela.imagem}`);
  }
  exigir(o.servicos?.length, "servicos");
  for (const s of o.servicos) exigir(s.nome && s.valor > 0, "nome ou valor em um serviço");
  exigir(o.escopo?.length, "escopo");
  if (o.dominio) exigir(o.dominio.opcoes.filter((d) => d.incluso).length === 1, "uma (só uma) opção de domínio com incluso");
  const fontes = new Set(FONTES.map(([familia]) => familia));
  for (const f of [o.tema.fonteTitulo, o.tema.fonteTexto]) exigir(fontes.has(f), `a fonte "${f}" em gerar.js`);
}

function estilos(tema) {
  const fontes = FONTES.map(
    ([familia, arquivo, peso, estilo = "normal"]) =>
      `@font-face{font-family:"${familia}";src:url("${url(MODELO, "fontes", `${arquivo}.woff2`)}") format("woff2");font-weight:${peso};font-style:${estilo}}`,
  );
  const { fonteTitulo, fonteTexto, ...cores } = tema;
  const variaveis = Object.entries(cores).map(
    ([nome, valor]) => `--${nome.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${valor}`,
  );
  variaveis.push(`--fonte-titulo:"${fonteTitulo}",serif`, `--fonte-texto:"${fonteTexto}",sans-serif`);
  return `${fontes.join("\n")}\n:root{${variaveis.join(";")}}\n${fs.readFileSync(path.join(MODELO, "modelo.css"), "utf8")}`;
}

function montar(o, pasta) {
  const { nome, descricao, logo } = o.empresa;
  const marca = logo ? `<img src="${url(pasta, logo)}" alt="${escapar(nome)}">` : `<b>${escapar(nome)}</b>`;
  const rodape = (n) =>
    `<div class="rodape"><span>${escapar(descricao ? `${nome}, ${descricao}` : nome)}</span><span>${n} / ${o.tela ? 2 : 1}</span></div>`;
  const definicoes = (itens) =>
    itens.map((it) => `<div class="item"><h3>${escapar(it.titulo)}</h3><p>${rico(it.texto)}</p></div>`).join("");

  // Sem imagem, tudo cabe numa página só.
  const divisao = o.tela
    ? `${rodape(1)}</section><section class="pg"><div class="topo">${marca}<span>${escapar(o.cliente)}</span></div>`
    : "";
  const figura = o.tela
    ? `<figure class="tela"><img src="${url(pasta, o.tela.imagem)}" alt=""><figcaption>${escapar(o.tela.legenda)}</figcaption></figure>`
    : "";

  const paginas = `<section class="pg">
    <div class="topo">${marca}<span>${escapar(o.data)}</span></div>
    <h1>${rico(o.titulo)}</h1>
    <p class="cliente"><b>${escapar(o.cliente)}</b>${o.qualificacao ? `<br>${escapar(o.qualificacao)}` : ""}</p>
    <p class="objeto">${rico(o.objeto)}</p>
    ${figura}
    <h2>Escopo</h2>
    <div class="lista">${definicoes(o.escopo)}</div>
    ${divisao}
    <h2>Investimento</h2>
    <table><thead><tr><th>Serviço</th>${o.dominio ? "<th>Domínio</th>" : ""}<th>Valor total</th><th>Parcelamento</th></tr></thead>
      <tbody>${linhasDePreco(o)
        .map((l) => `<tr><td>${escapar(l.nome)}</td>${l.dominio ? `<td>${l.dominio}</td>` : ""}<td class="valor">${l.total}</td><td>${l.parcelas}</td></tr>`)
        .join("")}</tbody></table>
    <h2>Condições</h2>
    <div class="condicoes">${definicoes(o.condicoes)}</div>
    <h2>Aprovação</h2>
    <p class="objeto">${rico(o.aprovacao)} <a href="https://wa.me/${o.whatsapp.numero}">${escapar(o.whatsapp.exibicao)}</a>.</p>
    ${rodape(o.tela ? 2 : 1)}
  </section>`;

  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Orçamento, ${escapar(o.cliente)}, ${escapar(nome)}</title><style>${estilos(o.tema)}</style></head><body>${paginas}</body></html>`;
}

async function main() {
  if (!process.argv[2]) throw new Error("uso: node gerar.js <pasta com orcamento.json>");
  const pasta = path.resolve(process.argv[2]);
  const padrao = lerJson(path.join(MODELO, "padrao.json"));
  const dados = lerJson(path.join(pasta, "orcamento.json"));
  const o = { ...padrao, ...dados, tema: { ...padrao.tema, ...dados.tema } };
  validar(o, pasta);

  const html = path.join(pasta, "orcamento.html");
  fs.writeFileSync(html, montar(o, pasta));
  const navegador = await abrirNavegador();
  try {
    const pagina = await navegador.newPage();
    await pagina.goto(url(html), { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);
    const estouradas = await pagina.$$eval(".pg", (pgs) =>
      pgs.flatMap((p, i) => (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1 ? [i + 1] : [])),
    );
    if (estouradas.length) throw new Error(`conteúdo não cabe na página ${estouradas.join(", ")}: encurte os textos`);
    const pdf = path.join(pasta, "..", o.arquivo);
    await pagina.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
    console.log(pdf);
  } finally {
    await navegador.close();
    fs.rmSync(html);
  }
}

main().catch((erro) => {
  console.error(erro.message);
  process.exitCode = 1;
});
