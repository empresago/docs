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
| Os testes A/B e o split não rodam | `devs.goab.io` em `script-src` | Nenhuma variante é aplicada. |
| Eventos e conversões não aparecem nos resultados | `evts.goab.io` em `connect-src` | O teste roda, mas não mede. |
| O heatmap não mostra cliques | `heatmap.goab.com.br` em `script-src` ou `evts.goab.io` em `connect-src` | Sem captura. |
| O heatmap mostra cliques mas sem imagem de fundo | `evts.goab.io` em `connect-src` | O print não é enviado. |
| O preview não abre | `preview.goab.com.br` em `script-src` ou `devs.goab.io` em `connect-src` | A variante não é exibida. |
| O editor visual não carrega o site | `frame-ancestors` sem `https://app.goab.io`, ou `X-Frame-Options` | O painel não consegue exibir a página. Veja [o iframe do painel](./iframe-do-painel). |
| O editor visual abre, mas sem barra de ferramentas ou sem estilo | `devs.goab.io` em `script-src` ou `style-src` | Veja [Por recurso](./por-recurso#editor-visual). |
| A pesquisa web aparece sem as notas ou estrelas | `devs.goab.io` em `img-src` | Veja [Por recurso](./por-recurso#pesquisa-web). |

## Regras com `nonce` ou `hash`

Se a sua CSP exige `nonce` ou `hash` nos scripts, o `<script>` da GoAB que você instala precisa receber o `nonce` do seu servidor. A GoAB carrega outros scripts a partir dele (preview, heatmap, editor visual); se o seu `script-src` usa `'strict-dynamic'`, esses scripts herdam a confiança do script principal.

## Precisa de ajuda?

Envie ao suporte a lista de avisos de CSP do console (endereço bloqueado e diretiva) e o endereço da página.
