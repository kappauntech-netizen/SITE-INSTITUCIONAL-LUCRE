# Site institucional da Lucre — Vercel

Este é um projeto separado do **Lucre Intelligence**. Todo o site institucional funciona em uma única página e será publicado em um único domínio.

## 1. Crie um repositório separado no GitHub

Nome sugerido: `LUCRE-SITE`

No repositório vazio, clique em **uploading an existing file** ou **enviando um arquivo existente**. Envie o conteúdo desta pasta para a raiz do repositório. Não envie apenas o arquivo ZIP.

## 2. Importe na Vercel

1. Entre em [vercel.com](https://vercel.com).
2. Clique em **Add New → Project**.
3. Escolha o repositório `LUCRE-SITE`.
4. Confirme **Framework Preset: Next.js**.
5. Mantenha **Root Directory: `./`**.
6. Não altere os comandos de instalação ou build.
7. Clique em **Deploy**.

A Vercel criará um único endereço, por exemplo `https://lucre-site.vercel.app`. O site inteiro, os seis idiomas, os temas e o formulário estarão nesse mesmo link.

## Atualizações futuras

Substitua os arquivos alterados no mesmo repositório do GitHub. Cada commit na branch principal publicará automaticamente uma nova versão na Vercel.
