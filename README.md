# Ursat Telecom — site institucional

Site estático em [Astro](https://astro.build) com páginas Início, Sobre, Serviços e Contato.

## Comandos

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run preview   # serve o build
npm run og        # regenera og-image.png, logo.png e apple-touch-icon.png
```

## Onde editar

- `src/data/site.ts` — dados da empresa (telefone, WhatsApp, endereço, horários, redes, números, serviços, FAQ). Procure por `TODO`.
- `astro.config.mjs` — domínio de produção (`site`).
- `public/robots.txt` — URL do sitemap, se o domínio mudar.
- `src/styles/global.css` — cores e estilos (variáveis no topo).

## SEO

- Title, description, canonical, Open Graph e Twitter Card por página (`src/components/SEO.astro`).
- JSON-LD (`src/data/schema.ts`): LocalBusiness/Organization, WebSite, WebPage/AboutPage/ContactPage/CollectionPage, BreadcrumbList, Service e FAQPage.
- `sitemap-index.xml` automático, `robots.txt`, meta geo, manifest e ícones.

Valide após publicar em https://search.google.com/test/rich-results e https://validator.schema.org.
