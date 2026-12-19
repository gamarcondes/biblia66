# Bíblia66

Os 66 livros da Bíblia explicados, para ler e estudar — site estático em [Astro](https://astro.build).

- **1.261 páginas com HTML pronto**: home, 66 páginas de livro, 1.189 capítulos, plano, busca, sobre e 404.
- Cada página tem título, descrição, canonical, Open Graph e dados estruturados próprios.
- Sem servidor e sem banco: grifos, capítulos lidos, plano e tema ficam no navegador do usuário.
- Lighthouse: 100 em desempenho, acessibilidade, boas práticas e SEO.

## Funções

| Onde | O quê |
|---|---|
| `/` | Visão geral, biblioteca com filtros (testamento, grupo, tema, busca) e visualização em grade ou estante, linha do tempo, "a grande história" em 9 atos, quiz e comparador de livros |
| `/livro/<livro>` | Autor, data, resumo, Cristo no livro, versículo-chave, temas, capítulos |
| `/biblia/<livro>/<cap>` | Leitura com grifos, copiar/enviar versículo, tamanho da letra, marcar como lido, setas do teclado |
| `/biblia` | Índice de todos os livros com progresso e "continuar de onde parou" |
| `/plano` | A Bíblia em 365 dias, equilibrado pelo tamanho dos capítulos |
| `/busca` | Concordância em 31.104 versículos (acentos opcionais, frase exata entre aspas) |

## Rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Publicar

Qualquer hospedagem de site estático serve a pasta `dist/` (comando `npm run build`):
**Vercel**, **Netlify** ou **Cloudflare Pages** — importe o repositório e aponte o domínio
`compreendabiblia.com`. Endereços limpos (`/livro/genesis`) e o 404 real já funcionam.

## Texto bíblico

[Bíblia Livre](https://creativecommons.org/licenses/by/3.0/br/) (CC BY 3.0 BR), via
[scrollmapper/bible_databases](https://github.com/scrollmapper/bible_databases).
Para regenerar `src/data/biblia-livre.json`:

```bash
python3 scripts/build-bible.py caminho/PorBLivre.json src/data/biblia-livre.json
```

`scripts/make-images.cjs` gera `public/og.png` e os ícones (requer Playwright).

## Onde editar o conteúdo

- `src/data/books.ts` — dados e textos dos 66 livros
- `src/data/history.ts` — linha do tempo e "a grande história"
- `src/styles/global.css` — cores e tipografia (claro e escuro)
