---
sidebar_position: 2
---

# Enviar pelo código do site

O aviso é um `push` no objeto global `GOAB`, que o script da GoAB cria na página.

## O formato

```js
window.GOAB = window.GOAB || [];
window.GOAB.push({
  type: 'event',
  data: {
    event: 'pageview',
    props: { url: 'https://loja.com/checkout/pagamento' },
  },
});
```

| Campo | Valor |
|---|---|
| `type` | Sempre `'event'`. Um item sem `type` é ignorado. |
| `data.event` | Sempre `'pageview'`. |
| `data.props.url` | A URL da página nova, **completa** (com `https://` e o domínio). |

A primeira linha (`window.GOAB = window.GOAB || []`) garante que o aviso funcione mesmo que o script da GoAB ainda não tenha carregado: o que for enviado antes fica na fila e é processado assim que o script inicia.

:::tip Envie a URL completa
As condições de URL do painel comparam o texto inteiro. Uma condição "é igual a `https://loja.com/planos`" não bate com `/planos`. Para montar a URL sem escrever o domínio à mão, use `window.location.origin + '/checkout/pagamento'`.
:::

## SPA: avisar a cada troca de rota

Envie o pageview **depois** que a rota mudou, com o endereço novo. O pageview do carregamento já é automático: envie só nas trocas seguintes.

### React Router

```jsx
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export function AvisarGoab() {
  const location = useLocation();
  const primeira = useRef(true);

  useEffect(() => {
    if (primeira.current) {
      primeira.current = false; // o carregamento já foi avisado pela GoAB
      return;
    }
    window.GOAB = window.GOAB || [];
    window.GOAB.push({
      type: 'event',
      data: { event: 'pageview', props: { url: window.location.href } },
    });
  }, [location.pathname, location.search]);

  return null;
}
```

### Next.js (App Router)

```jsx
'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export function AvisarGoab() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const primeira = useRef(true);

  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    window.GOAB = window.GOAB || [];
    window.GOAB.push({
      type: 'event',
      data: { event: 'pageview', props: { url: window.location.href } },
    });
  }, [pathname, searchParams]);

  return null;
}
```

Como o componente usa `useSearchParams`, o Next.js exige que ele fique dentro de um `<Suspense>`. No `layout`:

```jsx
import { Suspense } from 'react';
import { AvisarGoab } from './AvisarGoab';

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Suspense fallback={null}>
          <AvisarGoab />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
```

### Vue Router

```js
import { START_LOCATION } from 'vue-router';

router.afterEach((to, from, failure) => {
  if (failure) return; // a navegação foi cancelada: a página não mudou
  if (from === START_LOCATION) return; // o carregamento já foi avisado pela GoAB
  window.GOAB = window.GOAB || [];
  window.GOAB.push({
    type: 'event',
    data: { event: 'pageview', props: { url: window.location.href } },
  });
});
```

## URL virtual: etapa sem endereço próprio

Quando a etapa não muda o endereço, envie o pageview no momento em que ela aparece, com a URL que você escolheu para ela:

```js
function avisarEtapa(etapa) {
  window.GOAB = window.GOAB || [];
  window.GOAB.push({
    type: 'event',
    data: {
      event: 'pageview',
      props: { url: window.location.origin + '/checkout/' + etapa },
    },
  });
}

avisarEtapa('pagamento'); // https://loja.com/checkout/pagamento
```

No painel, configure o experimento com essa mesma URL (por exemplo, **URL contém** `/checkout/pagamento`).

## Cuidados

- **Um pageview por mudança de página.** Para quem já está no teste, cada pageview aplica a variante de novo. Pageview repetido para a mesma página faz o código da variante rodar mais de uma vez.
- **Envie depois que o conteúdo novo existe.** A variante é aplicada no momento do pageview. Se o elemento que ela altera ainda não está na página, o código da variante precisa esperar por ele (o código gerado pelo editor visual já espera).
- **Ao sair da etapa, avise também.** O CSS da variante só sai da página no pageview seguinte. Se o visitante volta da etapa `pagamento` para a `carrinho`, envie o pageview da `carrinho`.
- **O JavaScript da variante não é desfeito.** Ao sair da página do teste, a GoAB remove o CSS da variante. O que o JavaScript da variante já mudou na página continua lá.

## Próximo passo

Confira se o aviso chegou em [Verificar e problemas comuns](./verificar-e-problemas.md).
