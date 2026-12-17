import type { Locale } from '../i18n/ui';

export interface GlossaryEntry {
  it: string;
  en: string;
}

export const TECH_GLOSSARY: Record<string, GlossaryEntry> = {
  'WebGL': {
    it: 'API grafica nativa del browser per renderizzare modelli 3D interattivi lato client senza plugin esterni.',
    en: 'Native browser graphics API for rendering interactive 3D models client-side with zero plugins.',
  },
  'STEP BREP': {
    it: 'Standard CAD industriale (ISO 10303) per esportare solidi 3D matematici esatti pronti per ufficio tecnico e produzione.',
    en: 'Industrial CAD standard (ISO 10303) for exporting exact mathematical 3D solids ready for engineering and manufacturing.',
  },
  'AES-256-GCM': {
    it: 'Cifratura autenticata via Web Crypto API usata per proteggere listini e dati commerciali nel browser.',
    en: 'Authenticated encryption via Web Crypto API used to protect pricing catalogs and commercial data in the browser.',
  },
  'MCP (JSON-RPC 2.0)': {
    it: 'Model Context Protocol: standard aperto che consente a modelli LLM (es. ChatGPT/Codex) di invocare strumenti locali in modo strutturato e verificabile.',
    en: 'Model Context Protocol: open standard enabling LLMs (e.g. ChatGPT/Codex) to invoke local tools in a structured, auditable way.',
  },
  'Autodesk Inventor API': {
    it: 'Interfaccia COM/.NET di Autodesk Inventor per creare, modificare e validare parametricamente parti (.ipt), assiemi (.iam) e distinte base.',
    en: 'Autodesk Inventor COM/.NET interface to programmatically generate, modify, and validate parametric parts (.ipt), assemblies (.iam), and BOMs.',
  },
  'C# / .NET': {
    it: 'Stack Windows nativo ad alte prestazioni utilizzato per integrare API CAD desktop, credenziali DPAPI e tunnel sicuri.',
    en: 'High-performance native Windows stack used to bridge desktop CAD APIs, DPAPI credentials, and secure tunnels.',
  },
  'EfficientSAM-Ti (ONNX)': {
    it: 'Modello di computer vision leggero eseguito 100% offline su CPU tramite ONNX Runtime per segmentare sagome da foto e rilievi.',
    en: 'Lightweight computer vision segmentation model running 100% offline on CPU via ONNX Runtime to extract shapes from calibrated photos.',
  },
  'Open CASCADE (OCP)': {
    it: 'Kernel geometrico CAD open-source usato in Python per analizzare solidi STEP, estrarre profondità e generare DXF di precisione.',
    en: 'Open-source CAD geometric kernel used from Python to analyze STEP solids, extract machining depths, and generate precision DXF files.',
  },
  'Python / PySide6': {
    it: 'Ecosistema Python con interfaccia desktop Qt nativa per realizzare applicazioni Windows standalone orientate alla produzione.',
    en: 'Python ecosystem with native Qt desktop UI to build standalone Windows applications tailored for shop-floor workflows.',
  },
  'iLogic / VB.NET': {
    it: 'Motore di automazione integrato in Autodesk Inventor per applicare regole deterministiche di controllo qualità su assiemi e BOM.',
    en: 'Automation engine inside Autodesk Inventor used to enforce deterministic QA rules across CAD assemblies and Bills of Materials.',
  },
  'SHA-256': {
    it: 'Impronta crittografica deterministica usata per garantire la tracciabilità immutabile delle verifiche CAD prima dell’import su ERP/MES.',
    en: 'Deterministic cryptographic hash used to guarantee immutable audit traceability of CAD checks before ERP/MES ingestion.',
  },
  'ERP / MES': {
    it: 'Integrazione tra gestionale aziendale (ERP) e controllo avanzamento produzione (MES) per eliminare discrepanze tra ufficio tecnico e fabbrica.',
    en: 'Integration between Enterprise Resource Planning (ERP) and Manufacturing Execution Systems (MES) to eliminate engineering-to-factory gaps.',
  },
  'Playwright': {
    it: 'Automazione browser headless usata sia per impaginazione PDF pixel-perfect da HTML/CSS sia per QA visuale desktop/mobile.',
    en: 'Headless browser automation used both for pixel-perfect PDF publishing from HTML/CSS and automated desktop/mobile visual QA.',
  },
  'FreeCAD / VTK': {
    it: 'Motore CAD e libreria di visualizzazione scientifica usati per generare automaticamente viste ortografiche e quote da modelli 3D STEP.',
    en: 'CAD kernel and scientific visualization toolkit used to automatically render orthographic views and dimensions from 3D STEP models.',
  },
  'Google Ads & GA4': {
    it: 'Gestione campagne performance B2B integrata con tracciamento conversioni, Data Layer e attribuzione sul funnel.',
    en: 'B2B performance campaign management paired with conversion tracking, Data Layer instrumentation, and funnel attribution.',
  },
  'GTM & Data Layer': {
    it: 'Infrastruttura Google Tag Manager e livello dati strutturato per misurare eventi, micro-conversioni, ROAS e qualità dei lead.',
    en: 'Google Tag Manager and structured Data Layer instrumentation to accurately measure events, micro-conversions, ROAS, and lead quality.',
  },
  'HubSpot & CRM': {
    it: 'Amministrazione CRM, segmentazione database B2B, lead scoring e workflow di marketing automation per nurturing e retention.',
    en: 'CRM administration, B2B database segmentation, lead scoring, and marketing automation workflows for nurturing and retention.',
  },
  'Magento Technical SEO': {
    it: 'Analisi DOM renderizzato, gestione canonical, gerarchia semantica, markup Product/Offer e crawl budget su e-commerce Magento.',
    en: 'Rendered DOM diagnostics, canonical strategy, heading hierarchy, Product/Offer structured data, and crawl budget optimization on Magento.',
  },
  'Astro & Cloudflare Pages': {
    it: 'Architettura web moderna zero-JS di default con distribuzione edge globale, Core Web Vitals al top e contenuti tipizzati MDX.',
    en: 'Modern zero-JS-by-default web architecture with global edge distribution, top Core Web Vitals, and typed MDX content.',
  },
  'Google Apps Script & GSC/GA4 API': {
    it: 'Automazione cloud su workspace Google che interroga le API ufficiali di Search Console e GA4 per monitoraggio settimanale e prioritizzazione SEO.',
    en: 'Cloud automation on Google Workspace querying official Search Console and GA4 APIs for weekly SEO monitoring and prioritization.',
  },
  'Design System & AGENTS.md': {
    it: 'Sistema di brand governance centralizzato (CSS, SVG, font e linee guida) esposto in formato AI-ready per standardizzare automaticamente UI e PDF.',
    en: 'Centralized brand governance system (CSS, SVG, fonts, and rules) exposed in an AI-ready format to automatically standardize UI and PDF outputs.',
  },
  'Serverless Functions': {
    it: 'Funzioni backend stateless (es. Netlify Functions) usate per autenticazione a sessione e lookup sicuri lato server senza esporre cataloghi sensibili al browser.',
    en: 'Stateless backend functions (e.g., Netlify Functions) powering session auth and protected server-side lookups without exposing sensitive catalogs to the browser.',
  },
  'SheetJS & Python/openpyxl': {
    it: 'Librerie JS e Python per leggere, riconciliare e validare fogli Excel/CSV tra CAD, ERP, CAM e flussi amministrativi.',
    en: 'JavaScript and Python libraries for parsing, reconciling, and validating Excel/CSV workbooks across CAD, ERP, CAM, and admin workflows.',
  },
};

export function getGlossaryDefinition(term: string, locale: Locale): string | null {
  const entry = TECH_GLOSSARY[term];
  return entry ? entry[locale] : null;
}
