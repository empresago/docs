---
sidebar_position: 3
---

# Caminhos e finalidade

Esta página lista cada caminho que o seu site chama, para que serve e **quando** a chamada acontece.

Nos caminhos abaixo:

- `{contaId}` é o número da sua conta na GoAB.
- `{versão}` é a versão da biblioteca. **Ela muda** quando a GoAB publica uma atualização, por isso libere pelo **endereço** (por exemplo `https://heatmap.goab.com.br`) e não por um caminho com a versão fixa.

## `https://devs.goab.io`

| Caminho | Finalidade | Quando |
|---|---|---|
| `/{contaId}/application.js` | Script principal da GoAB. Decide a variante dos testes A/B e de redirecionamento e dispara os demais recursos. É o script que você instala no site. | Sempre |
| `/{contaId}/preview-data` | Dados da variante que está sendo visualizada. | Pré-visualização |
| `/visual-editor/…/ve-handshaker.js` | Conversa entre a sua página e o editor visual do painel. | Editor visual |
| `/ve/*.js` e `/ve/*.css` | Scripts e estilos do editor visual. | Editor visual |
| `/lib/latest/survey.js` | Biblioteca da pesquisa web. | Pesquisa web |
| `/static/survey/*` | Imagens da pesquisa web (notas e estrelas). | Pesquisa web |

## `https://evts.goab.io`

| Caminho | Finalidade | Quando |
|---|---|---|
| `/{contaId}/event` | Eventos e conversões dos testes e, no heatmap, os cliques. | Sempre |
| `/{contaId}/heatmap-print/{heatmapId}/{dispositivo}/{faixa}/necessario` | Pergunta se ainda falta a imagem de fundo do heatmap para aquele dispositivo e faixa de largura. | Heatmap |
| `/{contaId}/heatmap-print/{heatmapId}/{dispositivo}/{faixa}/enviar-snapshot` | Envia a cópia da página com a qual a GoAB monta a imagem de fundo do heatmap. | Heatmap, só se faltar a imagem |

`{heatmapId}` identifica o heatmap; `{dispositivo}` e `{faixa}` correspondem às larguras de referência (desktop 1440 px, tablet 768 px e mobile 390 px, com tolerância de 40 px).

## `https://preview.goab.com.br`

| Caminho | Finalidade | Quando |
|---|---|---|
| `/{versão}/preview.js` | Script que executa a pré-visualização das variantes. | Pré-visualização |

## `https://heatmap.goab.com.br`

| Caminho | Finalidade | Quando |
|---|---|---|
| `/{versão}/heatmap.js` | Captura os cliques do heatmap. | Heatmap |
| `/{versão}/print.js` | Captura a imagem de fundo do heatmap. É carregado só quando necessário. | Heatmap, só se faltar a imagem |

## Como a imagem de fundo do heatmap é feita

A imagem de fundo do heatmap é capturada **no navegador do visitante**: o script lê a página e envia ao `evts.goab.io` uma cópia estrutural dela, a partir da qual a GoAB monta a imagem. Isso só acontece quando ainda falta a imagem para aquele heatmap, dispositivo e faixa de largura. Veja [Por recurso](./por-recurso.md#heatmap) para o que é mascarado.
