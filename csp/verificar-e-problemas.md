---
sidebar_position: 6
---

# Verificar e problemas comuns

## Teste a política sem bloquear ninguém

Antes de ativar uma CSP nova, publique-a como **somente relatório**. O navegador registra o que bloquearia, mas não bloqueia:

```text
Content-Security-Policy-Report-Only: script-src 'self' https://devs.goab.io https://preview.goab.com.br https://heatmap.goab.com.br; connect-src 'self' https://evts.goab.io https://devs.goab.io; style-src 'self' https://devs.goab.io; img-src 'self' https://devs.goab.io;
```

Abra o site com o console do navegador aberto. Cada bloqueio aparece como um aviso de CSP com o endereço que foi barrado.

## O que fazer quando algo é bloqueado

| Sintoma | Endereço provável | O que quebra |
|---|---|---|
| Os testes A/B e de redirecionamento não rodam | `devs.goab.io` em `script-src` | Nenhuma variante é aplicada. |
| Eventos e conversões não aparecem nos resultados | `evts.goab.io` em `connect-src` | O teste roda, mas não mede. |
| O heatmap não mostra cliques | `heatmap.goab.com.br` em `script-src` ou `evts.goab.io` em `connect-src` | Sem captura. |
| O heatmap mostra cliques mas sem imagem de fundo | `evts.goab.io` em `connect-src` | A imagem de fundo não é enviada. |
| A pré-visualização não abre | `preview.goab.com.br` em `script-src` ou `devs.goab.io` em `connect-src` | A variante não é exibida. |
| O editor visual não carrega o site | `frame-ancestors` sem `https://app.goab.io`, ou `X-Frame-Options` | O painel não consegue exibir a página. Veja [o iframe do painel](./iframe-do-painel.md). |
| O editor visual abre, mas sem barra de ferramentas ou sem estilo | `devs.goab.io` em `script-src` ou `style-src` | Veja [Por recurso](./por-recurso.md#editor-visual). |
| A pesquisa web aparece sem as notas ou estrelas | `devs.goab.io` em `img-src` | Veja [Por recurso](./por-recurso.md#pesquisa-web). |

## Regras com `nonce` ou `hash`

Se a sua CSP exige `nonce` ou `hash` nos scripts, o `<script>` da GoAB que você instala precisa receber o `nonce` do seu servidor (ou ter o `hash` liberado).

Atenção ao `'strict-dynamic'`: nos navegadores que o respeitam, ele **ignora a lista de endereços** do `script-src`. Nesse caso, o `<script>` da GoAB precisa ter o `nonce`, e os scripts que ele carrega depois (pré-visualização, heatmap, editor visual) herdam a confiança dele. Os endereços listados neste guia continuam necessários para o `connect-src`, o `style-src` e o `img-src`.

```text
script-src 'nonce-{valor-do-seu-servidor}' 'strict-dynamic';
connect-src https://evts.goab.io https://devs.goab.io;
```

## Precisa de ajuda?

Envie ao suporte a lista de avisos de CSP do console (endereço bloqueado e diretiva) e o endereço da página.
