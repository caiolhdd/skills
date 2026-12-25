// Biblioteca de personagens em SVG. Cada função devolve o desenho com a origem nos pés.
// Ângulos em graus. `passo` é a fase da caminhada em radianos; `amp` é quanto as pernas abrem (0 = parado).
const girar = (angulo, x, y, dentro) => `<g transform="rotate(${angulo.toFixed(2)} ${x} ${y})">${dentro}</g>`;

function menina({ passo = 0, amp = 0, bracoEsq = 12, bracoDir = -12, piscada = 1, boca = 0, objeto = '' }) {
  const abre = Math.sin(passo) * amp;
  const perna = (x, a) => girar(a, x, -140, `<rect x="${x - 15}" y="-145" width="30" height="130" rx="15" fill="#b9714a"/><path d="M${x - 19} 0v-26q19-14 38 0l14 14v12z" fill="#e2483d"/>`);
  const braco = (x, a, extra = '') => girar(a, x, -262, `<rect x="${x - 14}" y="-270" width="28" height="118" rx="14" fill="#c47f55"/><circle cx="${x}" cy="-150" r="18" fill="#c47f55"/>${extra}`);
  const cachos = [[-78, -330, 44], [-70, -400, 50], [-24, -448, 50], [34, -446, 50], [76, -396, 48], [80, -330, 42]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const olho = (x) => `<ellipse cx="${x}" cy="-356" rx="11" ry="${15 * piscada + 1}" fill="#2b1a14"/><circle cx="${x + 4}" cy="-361" r="${4 * piscada}" fill="#fff"/>`;
  return `${braco(-46, bracoEsq)}${perna(-26, abre)}${perna(26, -abre)}
    <g fill="#3a2119">${cachos}</g>
    <path d="M-48-282q48-16 96 0l44 164q-92 30-184 0z" fill="#f6b91c"/>
    <path d="M-86-140q86 28 172 0l6 22q-92 30-184 0z" fill="#fff3cf"/>
    <circle cx="0" cy="-358" r="80" fill="#c47f55"/>
    <path d="M-78-372q10-66 78-66t78 66q-46-34-78-34t-78 34z" fill="#3a2119"/>
    ${olho(-28)}${olho(32)}
    <circle cx="-50" cy="-326" r="14" fill="#e8876a" opacity=".6"/><circle cx="54" cy="-326" r="14" fill="#e8876a" opacity=".6"/>
    <path d="M-20-326q22 ${22 + boca * 26} 44 0q-22 ${8 - boca * 8}-44 0z" fill="#7a1f24" stroke="#7a1f24" stroke-width="5" stroke-linejoin="round"/>
    <g transform="translate(44 -438) rotate(18)" fill="#e2483d"><path d="M0 0l-38-24v48zM0 0l38-24v48z"/><circle r="11"/></g>
    ${braco(46, bracoDir, objeto)}`;
}

function cachorro({ passo = 0, amp = 0, rabo = 0, orelha = 0, lingua = false }) {
  const perna = (x, a, cor) => girar(a, x, -70, `<rect x="${x - 13}" y="-78" width="26" height="78" rx="13" fill="${cor}"/>`);
  const s = Math.sin(passo) * amp;
  return `${girar(rabo, -88, -110, '<path d="M-84-104q-54-14-52-74" fill="none" stroke="#8a5a34" stroke-width="22" stroke-linecap="round"/>')}
    ${perna(-52, -s, '#c79566')}${perna(62, s, '#c79566')}
    <rect x="-104" y="-146" width="200" height="98" rx="49" fill="#e9bd8d"/><ellipse cx="-34" cy="-122" rx="42" ry="25" fill="#8a5a34"/>
    ${perna(-74, s, '#e9bd8d')}${perna(42, -s, '#e9bd8d')}
    <rect x="58" y="-160" width="62" height="16" rx="8" fill="#2f7fd1"/>
    <circle cx="104" cy="-190" r="56" fill="#e9bd8d"/><ellipse cx="146" cy="-172" rx="36" ry="26" fill="#fbe6cd"/>
    <circle cx="172" cy="-184" r="12" fill="#2b1a14"/><circle cx="116" cy="-204" r="9" fill="#2b1a14"/><circle cx="119" cy="-208" r="3" fill="#fff"/>
    ${lingua ? '<path d="M138-152q18 40 30-4z" fill="#ee6f7c"/>' : ''}
    ${girar(orelha, 78, -228, '<path d="M58-232q34-22 46 8q-2 60-36 66q-30-16-10-74z" fill="#8a5a34"/>')}`;
}

function girassol({ altura, abertura, giro = 0, piscada = 1 }) {
  if (altura <= 0) return '';
  const folha = (y, lado) => (altura > -y + 20 ? `<path d="M0 ${y}q${lado * 60}-56 ${lado * 112}-22q${lado * -40} 50 ${lado * -112} 22z" fill="#3f9b46"/>` : '');
  const petalas = Array.from({ length: 14 }, (_, i) => `<ellipse cx="0" cy="-92" rx="27" ry="56" transform="rotate(${(i * 360) / 14})" fill="${i % 2 ? '#ffc928' : '#ffb01f'}"/>`).join('');
  return `<path d="M0 6Q${10 * Math.sin(altura / 90)} ${-altura / 2} 0 ${-altura}" fill="none" stroke="#2f8a3c" stroke-width="20" stroke-linecap="round"/>${folha(-90, 1)}${folha(-170, -1)}
    <g transform="translate(0 ${-altura})"><g transform="rotate(${giro}) scale(${Math.max(abertura, 0.001)})">${petalas}</g>
    <g transform="scale(${0.24 + 0.76 * Math.min(abertura, 1)})"><circle r="70" fill="#7a4522"/>
    <g opacity="${Math.min(1, Math.max(0, abertura * 2 - 1))}"><ellipse cx="-24" cy="-10" rx="8" ry="${11 * piscada + 1}" fill="#fff3cf"/><ellipse cx="24" cy="-10" rx="8" ry="${11 * piscada + 1}" fill="#fff3cf"/><path d="M-26 14q26 30 52 0" fill="none" stroke="#fff3cf" stroke-width="7" stroke-linecap="round"/></g></g></g>`;
}
