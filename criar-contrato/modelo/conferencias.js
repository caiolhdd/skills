// Contas e conferências do contrato, sem navegador: documento, valor por extenso, datas e texto sem lacuna.

const soma = (digitos, pesos) => pesos.reduce((total, peso, i) => total + digitos[i] * peso, 0);
const digito = (total) => (total % 11 < 2 ? 0 : 11 - (total % 11));
const pesosDoCnpj = (n) => Array.from({ length: n }, (_, i) => ((n - 1 - i) % 8) + 2);

function cpfValido(cpf) {
  const d = [...cpf].map(Number);
  if (new Set(d).size === 1) return false;
  return [9, 10].every((n) => digito(soma(d, Array.from({ length: n }, (_, i) => n + 1 - i))) === d[n]);
}

/** Vale também para o CNPJ com letras: cada caractere conta pelo código dele menos 48. */
function cnpjValido(cnpj) {
  const d = [...cnpj].map((c) => c.charCodeAt(0) - 48);
  if (new Set(d).size === 1) return false;
  return [12, 13].every((n) => digito(soma(d, pesosDoCnpj(n))) === d[n]);
}

/** Devolve { tipo, texto, valido } de um CPF ou CNPJ, com ou sem pontuação. */
function lerDocumento(bruto) {
  const limpo = String(bruto ?? "").toUpperCase().replace(/[.\-/\s]/g, "");
  if (/^\d{11}$/.test(limpo)) return { tipo: "CPF", texto: limpo.replace(/(.{3})(.{3})(.{3})(.{2})/, "$1.$2.$3-$4"), valido: cpfValido(limpo) };
  if (/^[A-Z\d]{12}\d{2}$/.test(limpo)) return { tipo: "CNPJ", texto: limpo.replace(/(.{2})(.{3})(.{3})(.{4})(.{2})/, "$1.$2.$3/$4-$5"), valido: cnpjValido(limpo) };
  return { tipo: "CPF ou CNPJ", texto: String(bruto ?? ""), valido: false };
}

const UNIDADES = ["", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
const DEZENAS = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
const CENTENAS = ["", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];

function ateMil(n) {
  if (n === 100) return "cem";
  const resto = n % 100;
  const dezena = resto < 20 ? UNIDADES[resto] : [DEZENAS[Math.floor(resto / 10)], UNIDADES[resto % 10]].filter(Boolean).join(" e ");
  return [CENTENAS[Math.floor(n / 100)], dezena].filter(Boolean).join(" e ");
}

function inteiroPorExtenso(n) {
  const milhoes = Math.floor(n / 1e6);
  const milhares = Math.floor(n / 1000) % 1000;
  const resto = n % 1000;
  const partes = [];
  if (milhoes) partes.push(`${ateMil(milhoes)} ${milhoes > 1 ? "milhões" : "milhão"}`);
  if (milhares) partes.push(milhares === 1 ? "mil" : `${ateMil(milhares)} mil`);
  if (resto) partes.push(ateMil(resto));
  // O "e" antes da última parte só entra quando ela é redonda ou menor que cem: "mil e duzentos", "mil duzentos e dez".
  const ultima = resto || milhares;
  const liga = ultima < 100 || ultima % 100 === 0 ? " e " : " ";
  return partes.length > 1 ? partes.slice(0, -1).join(" ") + liga + partes.at(-1) : partes[0];
}

function dinheiroPorExtenso(centavos) {
  const reais = Math.floor(centavos / 100);
  const resto = centavos % 100;
  const partes = [];
  if (reais) partes.push(`${inteiroPorExtenso(reais)} ${reais % 1e6 === 0 ? "de reais" : reais > 1 ? "reais" : "real"}`);
  if (resto) partes.push(`${ateMil(resto)} ${resto > 1 ? "centavos" : "centavo"}`);
  return partes.join(" e ");
}

const dinheiro = (centavos) => `R$ ${(centavos / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;
const emCentavos = (valor) => Math.round(valor * 100);

/** "2027-02-10" vira "10/02/2027". Data que não existe, como 31 de fevereiro, para. */
function dataBrasileira(iso) {
  const data = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(`${iso}T00:00:00Z`) : new Date(NaN);
  if (Number.isNaN(data.getTime()) || data.toISOString().slice(0, 10) !== iso) throw new Error(`a data "${iso}" não existe (use ano-mês-dia, como 2027-02-10)`);
  return iso.split("-").reverse().join("/");
}

const LACUNA = /\[[^\]]*\]|_{3,}|\bX{3,}\b|\ba definir\b|\ba combinar\b/i;
const acharLacuna = (texto) => texto.match(LACUNA)?.[0] ?? null;

module.exports = { lerDocumento, dinheiro, dinheiroPorExtenso, emCentavos, dataBrasileira, acharLacuna };
