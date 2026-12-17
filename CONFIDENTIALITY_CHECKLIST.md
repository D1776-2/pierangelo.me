# Protocollo di Revisione Riservatezza & Copyright (`pierangelo.me`)

Ogni caso studio, testo, screenshot, fotografia, video o estratto PDF destinato a `pierangelo.me` deve superare questa verifica prima del commit/pubblicazione.

## 1. Dati Aziendali, Commerciali e Personali (NDA / GDPR)
- [ ] Nessun listino prezzi, margine reale, fatturato interno o dato di spesa riservato non autorizzato (usare solo variazioni `%` o ordini di grandezza già pubblici nel CV).
- [ ] Nessun nome di cliente finale, fornitore, lead o indirizzo email di terzi visibile in dashboard, report, email o screenshot.
- [ ] Nessun codice articolo/SKU interno sensibile, URL di ambienti privati/staging, IP interni, tunnel URL, API key o credenziali.
- [ ] Nessun dato personale sensibile (es. numero di telefono personale tenuto fuori dal sito pubblico, presente solo sul CV PDF se desiderato).

## 2. Proprietà Intellettuale & Asset Tecnici
- [ ] Nessun file CAD/STEP/DXF proprietario reso scaricabile o esposto in dettaglio costruttivo.
- [ ] Screenshot e video di software interni (configuratori, tool CAD/CAM, validatori ERP/MES) realizzati con **geometrie dimostrative/generiche** o **dati sintetici**, oppure con aree sensibili accuratamente oscurate.
- [ ] Dove non è opportuno mostrare UI/dati reali, sostituire con `<ArchitectureFlow />` (diagramma logico/architetturale) e metriche aggregate.

## 3. Brand, Marchi & Naming
- [ ] Titoli e testi dei progetti aziendali formulati in modo descrittivo e neutro (salvo esplicita autorizzazione all'uso di nomi/marchi interni).
- [ ] Nessun logo proprietario di terzi copiato senza licenza/autorizzazione.
- [ ] Indicare chiaramente nel frontmatter `confidentialityLevel` (`public` | `sanitized` | `architecture-only`) e, se opportuno, inserire `<ConfidentialityBadge />`.

## 4. Copyright Asset del Sito
- [ ] Font: esclusivamente Open Source self-hosted (`@fontsource-variable/plus-jakarta-sans`, `@fontsource/ibm-plex-mono`).
- [ ] Icone e diagrammi: SVG originali o librerie permissive (MIT/ISC).
- [ ] Foto e video: originali di proprietà o esplicitamente autorizzati alla pubblicazione sul portfolio personale.
