# Favicon — O Castelo das Marias

Os ícones atuais usam a imagem de perfil alinhada às redes sociais.

## Arquivos

| Arquivo | Tamanho | Uso |
|---|---|---|
| `favicon.ico` | 16/32/48 (multi) | Navegadores, aba do site |
| `favicon-32x32.png` | 32×32 | Aba / favoritos |
| `apple-touch-icon.png` | 180×180 | iPhone/iPad (tela inicial) |
| `icon-192.png` | 192×192 | Android / PWA |
| `icon-512.png` | 512×512 | PWA / manifest |

## Como instalar no Netlify

1. Coloque os arquivos `.ico` e `.png` na **raiz do site publicado**
   (a pasta que o Netlify serve — onde fica o `index.html`).
   Se o projeto usa uma pasta `public/` ou `static/`, coloque lá dentro,
   na raiz dela.
2. No `<head>` de cada página (ou no template/layout principal), cole:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
```

3. Faça o deploy. Se o favicon antigo continuar aparecendo, é cache:
   abra o site em janela anônima ou force a atualização (Ctrl+Shift+R).
   O `favicon.ico` na raiz é o que os navegadores procuram por padrão,
   mesmo sem as tags acima.

Para atualizar o ícone mostrado nos resultados do Google, publique as
alterações e peça uma nova indexação da página inicial no Google Search
Console. O Google atualiza o favicon quando rastreia novamente o site; isso
pode levar alguns dias e a exibição não é imediata nem garantida.
