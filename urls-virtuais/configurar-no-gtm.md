---
sidebar_position: 3
---

# Configurar no Google Tag Manager

Pelo GTM você envia o pageview à GoAB **sem alterar o código do site**. Cada configuração tem duas peças: um **acionador** (quando avisar) e uma **tag de HTML personalizado** (o aviso).

Há duas receitas. Use a que corresponde ao seu caso, ou as duas:

| Seu caso | Receita |
|---|---|
| SPA: o endereço muda, mas o site não recarrega | [Receita 1: troca de rota](#receita-1-spa-troca-de-rota) |
| A etapa muda e o endereço continua o mesmo | [Receita 2: URL virtual](#receita-2-url-virtual-por-evento-do-datalayer) |

:::info Antes de começar
O script da GoAB precisa estar instalado no site, direto no código ou pelo próprio GTM. A ordem de carregamento não importa: o aviso enviado antes de o script da GoAB carregar fica na fila e é processado quando ele inicia.
:::

## Receita 1: SPA (troca de rota)

### 1. Criar o acionador

1. No GTM, abra **Acionadores** e clique em **Novo**.
2. Em **Configuração do acionador**, escolha **Alteração do histórico**.
3. Em **Este acionador é disparado em**, deixe **Todas as alterações do histórico**.
4. Dê o nome `GoAB - Troca de rota` e salve.

Esse acionador dispara quando o site troca de rota (`pushState`, `replaceState`, botão voltar do navegador e mudança de `#`).

### 2. Criar a tag

1. Abra **Tags** e clique em **Nova**.
2. Em **Configuração da tag**, escolha **HTML personalizado**.
3. Cole o código abaixo:

   ```html
   <script>
     (function () {
       function semHash(u) { return String(u || '').split('#')[0]; }

       var url = window.location.href;
       var ultima = window.__goabUltimaUrl;
       if (ultima === undefined) {
         // primeira troca: compara com o endereço em que a página carregou
         var nav = window.performance && performance.getEntriesByType
           ? performance.getEntriesByType('navigation')[0]
           : null;
         ultima = nav ? nav.name : '';
       }
       window.__goabUltimaUrl = url;
       if (semHash(ultima) === semHash(url)) return;

       window.GOAB = window.GOAB || [];
       window.GOAB.push({
         type: 'event',
         data: { event: 'pageview', props: { url: url } }
       });
     })();
   </script>
   ```

4. Em **Acionamento**, selecione `GoAB - Troca de rota`.
5. Dê o nome `GoAB - Pageview de SPA` e salve.

O código só envia o pageview quando o endereço mudou de verdade. Ele ignora dois casos em que o acionador dispara sem troca de página: o site chamar `replaceState` sem mudar o endereço e o visitante clicar em uma âncora (`#secao`).

:::info Seu site usa rotas com `#`?
Em sites com rota no formato `https://loja.com/#/planos`, a troca de página está justamente no `#`. Nesse caso, troque a função `semHash` por `function semHash(u) { return String(u || ''); }`.
:::

:::warning Não use o acionador "Todas as páginas"
O pageview do carregamento já é enviado pela GoAB. Com "Todas as páginas" (ou "Visualização de página"), cada carregamento teria dois pageviews e o código da variante rodaria duas vezes.
:::

## Receita 2: URL virtual por evento do dataLayer

Use quando a etapa muda sem trocar o endereço. O exemplo é um checkout em uma página só, em que o site envia ao `dataLayer` um evento a cada etapa:

```js
dataLayer.push({ event: 'checkout_etapa', etapa: 'pagamento' });
```

Se o seu site ainda não envia um evento assim, peça ao time de desenvolvimento ou use outro acionador do GTM que marque a etapa (clique em um botão, visibilidade de um elemento).

### 1. Criar a variável com o nome da etapa

1. Abra **Variáveis** e, em **Variáveis definidas pelo usuário**, clique em **Nova**.
2. Em **Configuração da variável**, escolha **Variável da camada de dados**.
3. Em **Nome da variável da camada de dados**, digite `etapa`.
4. Dê o nome `DLV - etapa` e salve.

### 2. Criar o acionador

1. Abra **Acionadores** e clique em **Novo**.
2. Em **Configuração do acionador**, escolha **Evento personalizado**.
3. Em **Nome do evento**, digite `checkout_etapa`.
4. Dê o nome `GoAB - Etapa do checkout` e salve.

### 3. Criar a tag

1. Abra **Tags** e clique em **Nova**.
2. Em **Configuração da tag**, escolha **HTML personalizado**.
3. Cole o código abaixo:

   ```html
   <script>
     (function () {
       var etapa = {{DLV - etapa}};
       if (!etapa) return;

       window.GOAB = window.GOAB || [];
       window.GOAB.push({
         type: 'event',
         data: {
           event: 'pageview',
           props: { url: window.location.origin + '/checkout/' + etapa }
         }
       });
     })();
   </script>
   ```

4. Em **Acionamento**, selecione `GoAB - Etapa do checkout`.
5. Dê o nome `GoAB - Pageview de URL virtual` e salve.

Com `etapa: 'pagamento'`, a GoAB recebe a URL `https://loja.com/checkout/pagamento`.

:::tip `{{DLV - etapa}}` não leva aspas
O GTM troca `{{DLV - etapa}}` pelo valor da variável antes de executar o código. Escreva sem aspas em volta.
:::

### 4. Usar a URL virtual no painel

No experimento, configure a URL com o endereço virtual. Exemplo: **URL contém** `/checkout/pagamento`.

A mesma URL serve para uma métrica de pageview (conversão ao chegar na etapa `confirmacao`, por exemplo) e para condições de audiência.

## Publicar

1. Clique em **Visualizar** e teste no seu site (veja [Verificar e problemas comuns](./verificar-e-problemas.md)).
2. Com tudo certo, clique em **Enviar** e publique a versão.

## Próximo passo

Confira se o aviso chegou em [Verificar e problemas comuns](./verificar-e-problemas.md).
