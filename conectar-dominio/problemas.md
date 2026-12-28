# Problemas comuns e mensagens prontas

Conferido na documentação da Vercel em dezembro de 2026. Os valores de DNS são sempre os que a Vercel mostra **naquele projeto**.

## Descobrir a causa

| Sintoma | Verifique | Solução |
| --- | --- | --- |
| "Invalid Configuration" | `dig +short A dominio` contra o que a Vercel pede | Corrigir o registro e apagar o antigo |
| Abre em alguns lugares e em outros não | Dois registros A, ou um AAAA esquecido (`dig +short AAAA dominio`) | Deixar só o A pedido. A Vercel não atende por IPv6 em domínio externo |
| Com `www` abre, sem `www` não | Falta o registro A, ou falta adicionar o domínio no projeto | Adicionar os dois na Vercel e no DNS |
| "Another Vercel account is using this domain" | O domínio está em outra conta | Remover lá ou criar o registro TXT de verificação que a Vercel mostra |
| Aviso de segurança que não some | `dig CAA dominio +noall +answer` | Se houver CAA, liberar `letsencrypt.org`, ou apagar se ninguém usa |
| Redirecionamento sem fim | Cloudflare na frente, em modo SSL "Flexible" | Mudar para "Full" ou desligar o proxy (nuvem cinza) |
| Mostra o site antigo | Cache do aparelho ou da rede | Testar no 4G e em janela anônima |
| Parou de repente, sem mudança | `whois dominio`: vencimento e situação | Renovar, ou concluir a verificação pedida pelo registrador |
| E-mail parou depois da troca | `dig MX dominio` contra a cópia guardada | Recriar MX e TXT como estavam |
| Certo no DNS, página 404 da Vercel | O domínio está em outro projeto, ou não há publicação em produção | Ligar ao projeto certo e publicar |

Sem `dig` no computador, consulte em dns.google.

## Quanto esperar

- Registro A, CNAME ou TXT: em geral minutos, até o TTL antigo vencer.
- Troca de servidor DNS: até 24 a 48 horas.
- Certificado: sai sozinho depois que o DNS aponta certo.

Para trocar um site que já está no ar, baixe o TTL para 60 segundos **antes**, espere o antigo vencer e só então mude. Se algo falhar, a volta também é rápida. Depois, suba o TTL de novo.

## Preencher sem erro

| Campo | Certo | Errado |
| --- | --- | --- |
| Nome, para `www` | `www` | `www.dominio.com.br`, que em alguns painéis vira `www.dominio.com.br.dominio.com.br` |
| Nome, para o domínio puro | vazio ou `@`, conforme o painel | o domínio escrito inteiro |
| Valor do CNAME | exatamente o mostrado | com `https://` ou barra no fim |
| Valor do A | só números e pontos | com espaço no fim |

No domínio puro use A, não CNAME: ali já moram os registros de e-mail.

## Cópia de segurança

Guarde antes de mexer, com a data:

```bash
for tipo in NS A AAAA CNAME MX TXT CAA; do echo "== $tipo"; dig +short $tipo dominio.com.br; done
dig +short CNAME www.dominio.com.br
```

Veja também os subdomínios em uso: `mail`, `loja`, `painel`, `_dmarc` e a chave DKIM do e-mail. O comando não lista os que você não perguntar, então peça um print da zona inteira.

## Escolher e registrar

- Curto, fácil de falar por telefone, sem hífen nem letra dobrada. Diga em voz alta: a pessoa acerta escrever de primeira?
- Para negócio no Brasil, `.com.br` passa confiança e se registra no Registro.br com CPF ou CNPJ.
- Compare o preço **da renovação**, não só o do primeiro ano: em muitas extensões o segundo custa bem mais. Veja os dois na página do registrador, no dia.
- Registre no nome e no e-mail de quem é dono do negócio, nunca no de quem faz o site. Perder acesso a esse e-mail é perder o domínio.
- Ligue a renovação automática e a verificação em duas etapas.
- Domínio já ocupado: veja antes se o nome não é marca de outra empresa.

## E-mail no domínio

Os valores vêm do painel do serviço de e-mail. Estas três regras evitam a maior parte dos problemas:

| Registro | Para que serve | Cuidado |
| --- | --- | --- |
| **SPF** (TXT no domínio) | Diz quem pode enviar em nome dele | Só pode existir **um**. Dois serviços entram na mesma linha: `v=spf1 include:A include:B ~all`. O limite é de 10 consultas |
| **DKIM** (TXT ou CNAME em `chave._domainkey`) | Assina a mensagem | Cada serviço tem a sua. Uma não substitui a outra |
| **DMARC** (TXT em `_dmarc`) | Diz o que fazer com a mensagem que falha | Comece com `v=DMARC1; p=none;`, veja por algumas semanas se tudo passa e só então endureça para `quarantine` |

O Gmail exige SPF ou DKIM de quem envia para ele, e os três de quem passa de 5 mil mensagens por dia. Ter os três ajuda qualquer negócio a fugir do spam.

Confira com `dig +short TXT dominio.com.br` e `dig +short TXT _dmarc.dominio.com.br`. Para testar, envie para um Gmail, abra "Mostrar original" e veja se os três dizem PASS.

## Mensagens para o cliente

**Pedir acesso sem pedir senha**
> Oi, [nome]! Para ligar o domínio, preciso que você entre no [Registro.br ou outro] e cole dois valores que eu mando. Leva uns 5 minutos e você não precisa me passar a senha. Consegue agora?

**Pedir a cópia antes**
> Antes de mudar, tira um print da tela de DNS inteira, por favor. É a garantia de voltar tudo como estava.

**Depois de salvar**
> Salvou? Me manda um print da lista já com os dois registros. Eu confiro daqui.

**Enquanto espera**
> O registro está certo no seu provedor. Agora falta a internet atualizar, o que costuma levar de minutos a algumas horas. Eu aviso quando abrir. Não precisa mexer em nada.

**No ar**
> Pronto: [link] está no ar, com cadeado. Testei no computador e no celular. O domínio vence em [data]: deixe a renovação ligada para o site não cair.

## Depois de publicar

1. Abra com e sem `www`, com `http` e `https`: tudo termina no mesmo endereço.
2. Teste formulário, botão de WhatsApp e a imagem que aparece ao compartilhar.
3. Troque o endereço antigo onde ele aparece: Instagram, Google, assinatura de e-mail.
4. Se havia site antes, redirecione as páginas antigas mais visitadas.
5. Cadastre no Google Search Console e envie o mapa do site.
