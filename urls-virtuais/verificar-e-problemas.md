---
sidebar_position: 4
---

# Verificar e problemas comuns

## Como verificar

### 1. No modo Visualizar do GTM

Se você configurou pelo GTM, clique em **Visualizar** e navegue pelo site.

- **Receita 1 (SPA)**: a cada troca de rota aparece um evento **History Change** na lista à esquerda, com a tag `GoAB - Pageview de SPA` em **Tags disparadas**.
- **Receita 2 (URL virtual)**: ao chegar na etapa aparece o evento `checkout_etapa`, com a tag `GoAB - Pageview de URL virtual` em **Tags disparadas**.

### 2. Na pré-visualização do experimento

Abra a variante pela pré-visualização do painel e vá até a etapa. Na lista de eventos, cada pageview de URL virtual aparece como uma linha do tipo **URL Virtual**, com o caminho informado.

:::info Só a URL virtual aparece na lista
A lista mostra a URL do carregamento e os pageviews cuja URL é **diferente** do endereço do navegador. O pageview de uma troca de rota de SPA (Receita 1) leva o endereço real e não gera linha "URL Virtual". Para esse caso, confira pelo GTM ou pelo resultado: a variante aparece na rota do teste.
:::

### 3. Pelo resultado

Com o experimento ativo, navegue até a página (ou etapa) do teste **sem recarregar**. A variante deve ser aplicada na hora. Ao sair para uma página fora do teste, o CSS da variante deve sair.

## Problemas comuns

### A variante não aparece ao trocar de rota

- **O pageview não foi enviado.** Confira no modo Visualizar do GTM se a tag disparou naquela troca.
- **A URL enviada não bate com a URL do experimento.** Compare o texto exato. Se a condição é "é igual a", a URL precisa ser completa e idêntica, incluindo a barra final e os parâmetros.
- **A URL foi enviada sem o domínio.** Envie a URL completa (`https://loja.com/checkout/pagamento`), não só `/checkout/pagamento`.
- **O item foi enviado sem `type: 'event'`.** A GoAB ignora itens sem `type`.

### A variante aparece e some logo depois

O site redesenhou a página depois do pageview e apagou o que o JavaScript da variante tinha feito. A GoAB recoloca o CSS da variante, mas não executa o JavaScript de novo sozinha. Envie o pageview depois que o conteúdo novo estiver na tela, ou faça o código da variante esperar pelo elemento.

### O código da variante roda duas vezes

Há dois pageviews para a mesma página. As causas mais comuns:

- Uma tag com o acionador **Todas as páginas** além do pageview automático do carregamento.
- O pageview enviado pelo código do site **e** pelo GTM ao mesmo tempo. Escolha um dos dois.

### A variante continua na tela depois de sair da etapa

- **Faltou o pageview da saída.** O CSS da variante só é removido quando chega um pageview de uma página fora do teste. Envie o pageview também ao voltar ou avançar de etapa.
- **A mudança foi feita por JavaScript.** A GoAB remove o CSS da variante ao sair, mas não desfaz o que o JavaScript da variante alterou.

### A conversão por pageview não é contada

A métrica de pageview compara a condição com a URL informada no pageview. Confira se a etapa de conversão envia o pageview e se a URL bate com a condição da métrica.

### O heatmap não usa a URL virtual

É o comportamento esperado. O heatmap segue o endereço real do navegador e detecta sozinho a troca de rota. Uma etapa que não muda o endereço não vira uma página separada no heatmap.
