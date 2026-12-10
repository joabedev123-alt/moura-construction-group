# Descoberta em buscadores e no ChatGPT Search

Este guia descreve como revisar o rastreamento do site da Moura Construction Group no momento da publicação. Ele não promete posição, recomendação ou citação em respostas do ChatGPT.

## O que o site já faz

- `lang="en-US"`, um H1 por página, títulos e descrições próprios.
- Serviços, cidades e contato estão no HTML, não só em componentes que dependem de um feed.
- Dados estruturados descrevem a empresa e os serviços com nome, telefone, área atendida e `sameAs` apenas quando houver URL oficial.
- Não há endereço, avaliações ou horário inventados.
- `app/robots.ts` bloqueia o site inteiro até a publicação indexável.
- `app/sitemap.ts` só lista URLs absolutas quando `NEXT_PUBLIC_SITE_URL` está definido.
- `VERCEL_ENV=preview` permanece fora do índice mesmo que a indexação esteja ligada.

A indexação só liga quando as três condições existem ao mesmo tempo:

1. `NEXT_PUBLIC_SITE_URL` começa com `https://` e não é localhost.
2. `NEXT_PUBLIC_ALLOW_INDEXING=true`.
3. O deploy não é preview (`VERCEL_ENV` diferente de `preview`).

## Revisão antes de publicar

1. Confirme o domínio público e grave-o em `NEXT_PUBLIC_SITE_URL`.
2. Abra `/robots.txt` no domínio de produção. Com a indexação desligada, a regra é `Disallow: /`. Com a indexação ligada, a regra é `Allow: /` e o arquivo aponta para `https://SEU-DOMINIO/sitemap.xml`.
3. Abra `/sitemap.xml` e confira se cada URL usa o domínio público, sem localhost e sem domínio de prévia.
4. Veja o código-fonte de Home, Crown Molding, Service Areas e Contact. O telefone, o e-mail, as oito cidades e os serviços precisam aparecer no HTML.
5. Confira os dados visíveis contra `lib/site.ts`. O mesmo nome, telefone e Instagram devem ser usados no site, no Instagram e, quando existirem, no Facebook e no Google Business Profile.
6. No Google Search Console, adicione a propriedade do domínio, conclua a verificação e envie o sitemap. O token da metatag pode ir em `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
7. Consulte a documentação oficial vigente na data da publicação, porque os nomes dos robôs mudam:
   - Google: [Introdução ao robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) e a documentação atual de inspeção de URL no Search Console.
   - OpenAI / ChatGPT Search: [documentação de bots da OpenAI](https://platform.openai.com/docs/gptbot). Na revisão, identifique os user-agents atuais de busca e de treino (historicamente `OAI-SearchBot` para busca e `GPTBot` para treino) e decida, no `robots.txt`, se a busca pode rastrear. Não bloqueie o robô de busca se a intenção for ser elegível a citação.
8. Trate uma menção em resposta do ChatGPT como uma possibilidade. Conteúdo claro, HTML rastreável e perfis oficiais consistentes ajudam a descoberta. Isso não é uma garantia de recomendação.

## O que não publicar sem confirmação

Endereço comercial, horário, preços, número de projetos, avaliações, garantias, licenças, seguros e outras credenciais. Cidades no site são área de atendimento.
