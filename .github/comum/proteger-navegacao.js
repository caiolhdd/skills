// Deixa clicar num site real sem mudar dados nem sair dele. Quem barra é a rede, não o tipo do botão:
// um link inocente também pode enviar um pedido por JavaScript.
// Cópia de .github/comum/proteger-navegacao.js: mude lá e rode `node .github/ferramentas/sincronizar.mjs`.
// Não cobre: pedido GET que muda dados e conexão WebSocket. Por isso o roteiro continua precisando de revisão.
const LEITURA = ['GET', 'HEAD', 'OPTIONS'];

// O contexto precisa ser criado com serviceWorkers: 'block'; senão, o pedido feito por um deles escapa.
async function protegerNavegacao(contexto, pagina) {
  const bloqueios = [];
  let base = null; // o site do roteiro, conhecido depois da abertura
  let semEscrita = false;
  const mesmoSite = (endereco) => {
    const url = new URL(endereco);
    return url.protocol === base.protocol && url.host === base.host;
  };
  const daPagina = (pedido) => {
    try { return pedido.frame() === pagina.mainFrame(); } catch { return false; } // aba nova ainda sem quadro
  };
  const deOutraAba = (pedido) => {
    try { return pedido.frame().page() !== pagina; } catch { return true; }
  };
  await contexto.route('**/*', async (rota) => {
    const pedido = rota.request();
    const barrar = (motivo) => {
      bloqueios.push(`${motivo}: ${pedido.method()} ${pedido.url().split('?')[0]}`);
      return rota.abort('aborted'); // "aborted" mantém a página atual; os outros códigos abrem a tela de erro
    };
    if (base) {
      if (semEscrita && !LEITURA.includes(pedido.method())) return barrar('envio de dados');
      if (pedido.isNavigationRequest()) {
        if (deOutraAba(pedido)) return barrar('aba nova');
        if (daPagina(pedido) && !mesmoSite(pedido.url())) return barrar('saída do site');
      }
    }
    return rota.continue();
  });
  contexto.on('page', (outra) => { if (outra !== pagina) outra.close().catch(() => {}); });
  return {
    bloqueios,
    // Depois do goto: a partir daqui a página não sai do site.
    fixarSite: () => { base = new URL(pagina.url()); },
    // Antes do primeiro clique: a partir daqui nada é enviado.
    bloquearEnvios: () => { semEscrita = true; },
    // O servidor pode redirecionar um link interno para fora, e isso a rota não vê.
    conferirSite: () => {
      if (!mesmoSite(pagina.url())) throw new Error(`o site redirecionou para fora: ${pagina.url().split('?')[0]}`);
    },
  };
}

module.exports = { protegerNavegacao };
