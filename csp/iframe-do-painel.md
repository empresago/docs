---
sidebar_position: 5
---

# O iframe do painel

O **editor visual** e a **pré-visualização** abertos pelo painel exibem o seu site **dentro de um iframe**. Isso não é uma requisição do seu site: é o painel pedindo ao navegador para mostrar a sua página.

Se o seu site restringe quem pode exibi-lo em iframe, o painel precisa estar na lista.

## Cabeçalho ou meta?

A restrição de quem pode exibir a página é feita pela diretiva **`frame-ancestors`**, e só vale quando enviada no **cabeçalho HTTP** `Content-Security-Policy` (não funciona em `<meta>`).

Acrescente o painel aos valores que o seu site já permite:

```text
frame-ancestors 'self' https://app.goab.io;
```

(substitua `'self'` pelo que o seu site já usa, se for diferente.)

## E o `X-Frame-Options`?

Se o seu site envia `X-Frame-Options: DENY` ou `SAMEORIGIN`, o painel não consegue exibi-lo. Remova o cabeçalho e use `frame-ancestors` no lugar, como acima.

## Quem precisa disso

Só quem usa o **editor visual** ou a **pré-visualização** a partir do painel. Os testes publicados e os visitantes do seu site não passam por esse iframe.
