# pierangelo.me

Portfolio tecnico bilingue (**IT / EN**) e collaterale interattivo del CV di **Pierangelo Sabatino** (Marketing Technologist · Performance Marketing, CRM & AI Process Automation), costruito con **Astro + MDX** secondo i principi di **Modern Web Guidance**.

## Sviluppo locale

```bash
pnpm install
pnpm dev
```

Build di produzione statica:

```bash
pnpm build
```

## Deploy su Cloudflare Workers Static Assets

- **Build command:** `pnpm run build`
- **Deploy command:** `npx wrangler deploy`
- **Configurazione:** `wrangler.jsonc` (serve `./dist` con `404-page`, `public/_headers` e observability)
- **Node version:** `22` (da `.node-version`)

## Governance Riservatezza & Media

Prima di aggiungere nuovi casi studio, foto, video o documenti, seguire [CONFIDENTIALITY_CHECKLIST.md](./CONFIDENTIALITY_CHECKLIST.md). I materiali grezzi da revisionare vanno appoggiati nella cartella `_intake/` (esclusa da Git).
