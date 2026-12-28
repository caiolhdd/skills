---
name: conectar-dominio
description: "Liga um domínio (.com.br no Registro.br ou outro) a um projeto na Vercel e confere DNS e certificado. Use em 'conecte o domínio', 'projeto na Vercel', 'o site não abre', 'DNS'."
---

# Domínio na Vercel

Quem tem o domínio costuma mudar o DNS pelo celular. O que mais atrasa é copiar valor de tabela e achar que o DNS foi salvo quando não foi.

## Perguntar antes de começar

**Só comece com:**
1. O domínio exato, já registrado, e quem tem o login do Registro.br.
2. O que vai ser publicado: repositório, site pronto ou nada ainda.

**Pergunte na mesma mensagem, sem travar o trabalho:** já existe site ou e-mail nesse domínio? Trocar o DNS pode derrubar os dois. Guarde os registros atuais (`dig A`, `dig MX`, `dig TXT`, `dig NS`) antes de mudar qualquer coisa: é por eles que se desfaz.

Se há e-mail no domínio, mude só os registros A e CNAME do site. Não mexa em MX nem TXT e não troque os servidores DNS sem recriar todos os registros no novo.

**Ainda não tem domínio?** Em `problemas.md`, "Escolher e registrar" ajuda a decidir. Compra é com a pessoa, no nome e no login dela.

**O que não for dito, assuma e avise:** endereço sem `www` como principal, `www` redirecionando, repositório privado e publicação a cada push na `main`.

## Referências, ferramentas e resposta

- **Referências:** o print da zona DNS e a consulta são a verdade; compare os dois e aponte diferença. Tutorial e domínio de outro cliente não servem de fonte para valores.
- **Ferramentas:** conector da Vercel para ler os registros e a situação; `dig` e `whois` para conferir de fora; documentação oficial do registrador quando o menu não for o descrito aqui.
- **Resposta a cada passo:** uma ação por mensagem, com o valor pronto para copiar e o que a pessoa deve ver depois. Na conferência, use `registro | esperado | encontrado`.

## Fazer

1. Procure o projeto na Vercel antes de criar outro. Crie no time certo e adicione o domínio e o `www`.
2. **Leia na Vercel os registros DNS daquele domínio.** Eles variam por projeto: não reutilize os de outro cliente nem os da memória.
3. Mande os registros em blocos separados, um valor por bloco, porque tabela não dá para copiar no celular:

   Tipo A, nome vazio:
   ```
   <valor que a Vercel mostrou>
   ```

4. No Registro.br, o caminho é o domínio, **DNS**, **Editar zona**. Se a opção não aparecer, é preciso ativar o modo avançado, e o botão de salvar pode ficar travado por alguns minutos.
5. Se a Vercel disser que o domínio está em outro projeto, descubra qual antes de mover: forçar tira o outro site do ar.
6. Peça um print depois de **Salvar alterações**. Registro digitado e não salvo parece pronto na tela.

## Conferir

Se algo não abrir, vá para `problemas.md`: causa por sintoma, erros de preenchimento, prazos e mensagens prontas para o cliente.

Quando ele disser "veja", confira e responda com o que encontrou, não com "aguarde":

- `dig +short A dominio` e `dig +short CNAME www.dominio`, comparando com o que a Vercel pede.
- Em mais de uma rede, para saber se já espalhou: `for ns in 8.8.8.8 1.1.1.1 9.9.9.9; do dig +short A dominio @$ns; done`.
- Direto no servidor do domínio (`dig @<ns do domínio>`), para separar "não foi salvo" de "ainda está propagando".
- Situação do domínio na Vercel e certificado HTTPS.
- `curl -I` no endereço com e sem `www`, para ver o redirecionamento.

| O que aparece | O que é |
| --- | --- |
| O servidor do domínio não tem o registro | Não foi salvo no Registro.br |
| O servidor tem, outros não | Propagando |
| DNS certo e página de erro da Vercel | Falta publicar o projeto |
| DNS certo e aviso de segurança | Certificado ainda sendo emitido |

**E-mail:** se havia, compare `dig MX` e `dig TXT` com os guardados e peça à pessoa que envie e receba uma mensagem. Se ela vai criar e-mail com o domínio, ou se as mensagens caem no spam, veja "E-mail no domínio" em `problemas.md`.

**Se algo caiu:** volte os registros guardados, confirme que voltou e só então investigue.

**Vencimento:** veja em `whois dominio` até quando o domínio está pago e diga a data. Domínio vencido tira o site e o e-mail do ar.

Entregue o link no ar, com print do computador e do celular, e diga o que ainda falta. Não publique senha, token ou dado do titular do domínio em lugar nenhum.
