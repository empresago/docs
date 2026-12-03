---
slug: /
sidebar_position: 1
---

# CSP: o que liberar para a GoAB funcionar

Se o seu site usa uma **Content-Security-Policy (CSP)**, o navegador bloqueia qualquer script ou chamada de rede que a política não autorize. Para os testes A/B, os testes de redirecionamento, a pré-visualização, o heatmap, o editor visual e as pesquisas web da GoAB funcionarem, a CSP do site precisa liberar alguns endereços.

Este guia diz **quais endereços**, **quais caminhos** e **para que serve cada um**, para o seu time de segurança liberar só o necessário.

## A lista, em resumo

Quatro endereços cobrem todos os recursos:

| Endereço | Para que serve |
|---|---|
| `https://devs.goab.io` | Script principal da GoAB, dados da pré-visualização, editor visual e pesquisa web. |
| `https://evts.goab.io` | Envio de eventos, conversões e dados do heatmap. |
| `https://preview.goab.com.br` | Pré-visualização das variantes. |
| `https://heatmap.goab.com.br` | Captura do heatmap. |

## A CSP pronta para copiar

Acrescente estes endereços às diretivas que o seu site já tem (não substitua as suas):

```text
script-src   https://devs.goab.io https://preview.goab.com.br https://heatmap.goab.com.br;
connect-src  https://evts.goab.io https://devs.goab.io;
style-src    https://devs.goab.io;
img-src      https://devs.goab.io;
```

Se o seu site restringe quem pode exibi-lo dentro de um iframe, veja também [o iframe do painel](./iframe-do-painel.md).

:::tip Nem todo recurso precisa de tudo
Se você não usa heatmap, por exemplo, não precisa liberar `heatmap.goab.com.br`. A página [Por recurso](./por-recurso.md) mostra o que cada recurso exige.
:::

## Próximos passos

- [Endereços e diretivas](./dominios-e-diretivas.md): cada endereço e a diretiva em que entra.
- [Caminhos e finalidade](./paths-e-finalidade.md): cada caminho chamado pelo seu site e quando.
- [Por recurso](./por-recurso.md): o que liberar para testes A/B, redirecionamento, pré-visualização, heatmap, editor visual e pesquisa.
- [O iframe do painel](./iframe-do-painel.md): editor visual e pré-visualização dentro do painel.
- [Verificar e problemas comuns](./verificar-e-problemas.md): como testar a política e o que fazer se algo for bloqueado.
