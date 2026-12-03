---
sidebar_position: 2
---

# Endereços e diretivas

Cada endereço entra em uma ou mais diretivas da CSP, conforme o tipo de requisição que o navegador faz.

| Endereço | O que o seu site recebe ou envia | Diretivas |
|---|---|---|
| `https://devs.goab.io` | O script da GoAB, scripts e estilos do editor visual, a biblioteca e as imagens da pesquisa web, e os dados da pré-visualização. | `script-src`, `connect-src`, `style-src`, `img-src` |
| `https://evts.goab.io` | Eventos e conversões, cliques do heatmap e o envio da imagem de fundo do heatmap. | `connect-src` |
| `https://preview.goab.com.br` | O script que executa a pré-visualização das variantes. | `script-src` |
| `https://heatmap.goab.com.br` | Os scripts de captura do heatmap. | `script-src` |

Os caminhos exatos de cada endereço estão em [Caminhos e finalidade](./paths-e-finalidade.md).

## Por que diretivas diferentes

- **`script-src`**: de onde o navegador pode carregar scripts.
- **`connect-src`**: para onde o site pode enviar ou buscar dados (`fetch`, `XMLHttpRequest`, `sendBeacon`).
- **`style-src`**: de onde o navegador pode carregar folhas de estilo.
- **`img-src`**: de onde o navegador pode carregar imagens.

Se o seu site já usa `default-src` e não define uma diretiva específica, os endereços precisam entrar em `default-src`, ou você cria a diretiva específica com os valores que o seu site já tinha mais os da GoAB.

## O que não precisa ser liberado

Além dos quatro endereços acima, o seu site não precisa liberar nenhum outro endereço da GoAB. O painel (`app.goab.io`) só aparece em um caso: quando ele exibe o seu site dentro de um iframe, como no editor visual. Isso é uma regra sobre quem pode **exibir** o seu site, não sobre o que o site **carrega**; veja [O iframe do painel](./iframe-do-painel.md).
