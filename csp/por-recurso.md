---
sidebar_position: 4
---

# Por recurso

Libere só o que os recursos que você usa precisam. Todo recurso depende do script principal e do envio de eventos, então estes dois sempre entram.

## Base (sempre)

| Endereço | Diretiva |
|---|---|
| `https://devs.goab.io` | `script-src` |
| `https://evts.goab.io` | `connect-src` |

Nos testes com CSP em bloqueio, o `devs.goab.io` só precisou de `script-src` para o teste A/B rodar. O `connect-src` do `devs.goab.io` só é necessário para o [preview](#preview), e por isso a CSP da [introdução](./introducao.md) o inclui.

## Teste A/B e split

Só a base. Nenhum endereço a mais.

## Preview

Além da base:

| Endereço | Diretiva |
|---|---|
| `https://preview.goab.com.br` | `script-src` |
| `https://devs.goab.io` | `connect-src` (dados da variante) |

O preview também depende de [o iframe do painel](./iframe-do-painel.md), quando aberto de dentro do painel.

## Heatmap {#heatmap}

Além da base:

| Endereço | Diretiva |
|---|---|
| `https://heatmap.goab.com.br` | `script-src` |

O envio dos cliques e do print vai para o `https://evts.goab.io`, que a base já cobre.

### O que vai no print do heatmap

O print é montado a partir de uma cópia estrutural da página, feita no navegador do visitante. Antes de enviar, a GoAB mascara automaticamente, no texto capturado:

- CPF e CNPJ;
- e-mails;
- números de cartão;
- tokens e chaves longas.

Para deixar um trecho **fora** do print, coloque o atributo `data-goab-mascarar` no elemento. Ele e tudo que está dentro dele não entram no snapshot.

```html
<div data-goab-mascarar>Conteúdo que não deve aparecer no heatmap</div>
```

:::note
A máscara automática cobre padrões inequívocos de dado sensível. Ela não impede que outras informações visíveis na página apareçam. Se a sua página mostra dados pessoais em áreas que não seguem esses padrões, use o atributo `data-goab-mascarar`.
:::

Se o `evts.goab.io` estiver bloqueado, o site continua funcionando, mas o heatmap fica sem o print de fundo.

## Editor visual

Além da base:

| Endereço | Diretiva |
|---|---|
| `https://devs.goab.io` | `script-src`, `style-src` |

Mais a regra de [iframe do painel](./iframe-do-painel.md), porque o editor exibe o seu site dentro do painel.

## Pesquisa web

Além da base:

| Endereço | Diretiva |
|---|---|
| `https://devs.goab.io` | `script-src` (biblioteca), `img-src` (imagens de nota e estrela) |

Se você não usa pesquisa web, não precisa liberar `img-src`.
