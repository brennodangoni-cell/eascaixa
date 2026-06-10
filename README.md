# HairBrush 3 em 1 Clone

Clone estatico do build publicado no preview do Lovable.

## Rodar localmente

```bash
npm start
```

Depois abra:

```text
http://127.0.0.1:4174
```

Se quiser outra porta, rode com a variavel `PORT`.

## Deploy na Vercel

O arquivo `vercel.json` executa `npm run build` e publica a pasta `dist`.
Isso garante que os diretorios `assets` e `__l5e` sejam enviados com o site.

Observacao: o preview publicado expoe o HTML, CSS, JS compilado e assets finais. O repositorio-fonte original do Lovable nao fica disponivel pelo link publico, entao esta pasta preserva o build entregue ao navegador.
