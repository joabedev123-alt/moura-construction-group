# Moura Construction Group

Site institucional em inglês (en-US) para geração de orçamentos de crown molding e acabamentos internos no sudoeste da Flórida.

## Configuração

Todos os dados da empresa, contatos, cidades, redes, fotos e projetos ficam em `lib/site.ts`. Header, rodapé, páginas, botões e dados estruturados leem esse arquivo.

Antes de publicar:

1. Defina `NEXT_PUBLIC_SITE_URL` com o domínio público em HTTPS.
2. Ligue `NEXT_PUBLIC_ALLOW_INDEXING=true` somente na produção. Prévia e localhost permanecem fora do índice.
3. Coloque a logo oficial e as fotos aprovadas conforme os campos comentados em `lib/site.ts`.

O modelo das variáveis está em `.env.example`. A revisão de rastreamento para buscadores e ChatGPT Search está em `docs/search-discovery.md`.

## Scripts

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```
