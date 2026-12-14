---
slug: /
sidebar_position: 1
---

# URLs virtuais: avisar a GoAB que a página mudou

A GoAB decide em qual página o visitante está **quando o site carrega**. Em um site comum isso basta: cada página nova é um carregamento novo.

Em dois tipos de site, não basta:

- **SPA** (React, Vue, Angular, Next.js e parecidos): o visitante troca de página, o endereço muda, mas o site não recarrega.
- **Fluxo em etapas no mesmo endereço**: um checkout, um formulário ou um modal que avança de etapa sem trocar a URL.

Nos dois casos, o site precisa **avisar a GoAB** que a página mudou. Esse aviso é um evento `pageview` com a URL da página nova. Quando a URL informada não é a que está na barra de endereço, ela é uma **URL virtual**.

## O que é uma URL virtual

É um endereço que você inventa para dar nome a um momento do site que não tem URL própria.

| Situação | Endereço do navegador | URL enviada à GoAB |
|---|---|---|
| Etapa de pagamento de um checkout em uma página só | `https://loja.com/checkout` | `https://loja.com/checkout/pagamento` |
| Modal de cadastro aberto sobre a home | `https://loja.com/` | `https://loja.com/modal/cadastro` |
| Troca de rota em uma SPA | `https://loja.com/planos` | `https://loja.com/planos` (a real) |

No painel, você usa a URL virtual como qualquer outra URL: na **URL do experimento**, em condições de **audiência** e em **métricas de pageview**.

## O aviso, em uma linha

```js
window.GOAB = window.GOAB || [];
window.GOAB.push({
  type: 'event',
  data: { event: 'pageview', props: { url: 'https://loja.com/checkout/pagamento' } },
});
```

Há duas formas de enviar:

- [Pelo código do site](./enviar-pelo-codigo.md), quando o seu time de desenvolvimento cuida disso.
- [Pelo Google Tag Manager](./configurar-no-gtm.md), sem mexer no código do site.

## O que a GoAB faz com a URL informada

A cada `pageview` com URL, a GoAB trata o visitante como se ele estivesse naquele endereço:

| Recurso | O que acontece |
|---|---|
| **URL do experimento** | É comparada com a URL informada. Se bater, o visitante entra no teste e a variante é aplicada. |
| **Audiência por URL** | A condição é avaliada com a URL informada. |
| **Audiência "visitou página na sessão"** | O caminho da URL informada conta como página visitada. |
| **Métrica de pageview** | A conversão é contada quando a URL informada bate com a condição da métrica. |
| **Sair da página do teste** | Se a URL informada não pertence mais ao experimento, o CSS da variante é removido. |
| **Métricas de rolagem** | Os marcos de profundidade recomeçam para a página nova. |

:::info Qual URL vale
Vale a URL do **último pageview**, enquanto o endereço do navegador for o mesmo daquele momento. Se o endereço mudar depois e o site não enviar outro pageview, a GoAB volta a considerar o endereço real.
:::

## O que a GoAB já faz sozinha

- **Pageview do carregamento**: enviado automaticamente, com o endereço do navegador. Você não precisa enviar nada quando a página carrega.
- **Heatmap**: acompanha o endereço real e percebe sozinho a troca de rota de uma SPA. A URL virtual não muda a página em que o heatmap captura.

O que a GoAB **não** faz sozinha é perceber a troca de rota de uma SPA para os testes A/B. Sem o pageview, o teste só é avaliado no carregamento.

## Próximo passo

- [Enviar pelo código do site](./enviar-pelo-codigo.md)
- [Configurar no Google Tag Manager](./configurar-no-gtm.md)
