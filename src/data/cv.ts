import type { Locale } from '../i18n/ui';

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  relatedSlugs?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  details?: string;
}

export interface CVData {
  name: string;
  headline: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  summary: string;
  experience: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: string[];
  languages: string[];
}

export const CV_DATA: Record<Locale, CVData> = {
  it: {
    name: 'Pierangelo Sabatino',
    headline: 'Marketing Technologist · Performance Marketing, CRM & AI Process Automation',
    location: 'Guastalla (RE), Italia',
    email: 'pierangelo.sabatino@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pierangelosabatino/',
    github: 'https://github.com/D1776-2',
    summary:
      "Marketing Technologist e Digital Marketing Specialist con oltre 5 anni di esperienza B2B ed e-commerce all'intersezione tra performance marketing, CRM, ingegneria web e automazione dei processi aziendali. Unisco la gestione diretta di campagne ADV, tracciamento avanzato (GTM, GA4, Data Layer) e database CRM fino a ~100.000 contatti allo sviluppo end-to-end di software e pipeline operative — da configuratori 3D web e integrazioni LLM/MCP a validatori CAD/BOM verso ERP e MES — per eliminare la frizione tra marketing, ufficio tecnico e operations.",
    experience: [
      {
        role: 'Digital Marketing & Automation Specialist',
        company: 'Utek S.r.l.',
        location: 'Cadelbosco di Sopra (RE)',
        period: 'Apr 2024 – Presente',
        highlights: [
          "Performance ADV & CRO B2B: ristrutturazione di 3 campagne Google Ads core per l'ingegneria industriale con crescita 10x di traffico e visualizzazioni, mantenendo CPL in target (~300€) su lead altamente qualificati.",
          'Technical SEO & Email Automation: evoluzione dell’audit SEO Magento in pipeline settimanale automatizzata (Google Apps Script, API GSC/GA4, prioritizzazione AI; 29 test tecnici superati); piano editoriale B2B e template modulari Outlook-safe per Mailchimp (mc:edit) con QA visuale via Playwright.',
          'Vendor Management: coordinamento operativo di agenzie e consulenti esterni su progettazione, preventivazione, tempi, performance e budget.',
          'MarTech, Applied AI & Process Automation: evoluzione continua del configuratore web 3D parametrico fino alla v64 (modulo Manuali, area riservata, audit v63), server MCP LLM ↔ Autodesk Inventor (48 verifiche), pipeline CAD/BOM → ERP/CAM (119 regole XML, 162 test, 1.212 tubi a delta zero), app desktop AI offline (v1.3.3, -62% vertici DXF), Design System AI-ready v1.0 e suite di web app serverless/offline per logistica e HR.',
        ],
        relatedSlugs: [
          'configuratore-web-3d-parametrico',
          'server-mcp-llm-cad-inventor',
          'validazione-cad-bom-erp-mes',
          'ai-desktop-cad-shadowboard-profondita',
          'pipeline-manuali-tecnici-step',
          'performance-b2b-crm-seo-tecnica',
          'suite-webapp-logistica-pesi-hr',
        ],
      },
      {
        role: 'Marketing Technology & CRM Specialist',
        company: 'Maletti S.p.A.',
        location: 'Scandiano (RE)',
        period: 'Mar 2023 – Apr 2024',
        highlights: [
          'CRM & Marketing Automation Globale: amministrazione avanzata di HubSpot su un database B2B internazionale cresciuto da oltre 70.000 a quasi 100.000 contatti (rete distributori mondiale), gestendo segmentazione, customer journey e workflow di nurturing e riattivazione.',
          'Data Analytics & Reporting: sviluppo di dashboard direzionali dinamiche in Looker Studio integrando dati HubSpot, GA4 e Google Ads per il monitoraggio in tempo reale del funnel commerciale.',
          'Canali & ADV: ideazione e gestione campagne digital (+15% engagement) e report data-driven a supporto di lanci prodotto e fiere internazionali.',
        ],
      },
      {
        role: 'Technical Marketing & Digital Content Specialist',
        company: 'Selta - Digitalplatforms S.p.A.',
        location: 'Cadeo (PC)',
        period: 'Mar 2022 – Feb 2023',
        highlights: [
          'B2B Growth, LinkedIn & Technical Storytelling: crescita della pagina aziendale LinkedIn da poche centinaia a diverse migliaia di follower (+20% audience qualificata/mese), curando rubriche tecniche per tradurre tecnologie per infrastrutture di rete e distribuzione energia in contenuti accessibili ai decisori business.',
          'Email Marketing Salesforce & Corporate SEO: progettazione e invio di campagne email mensili su Salesforce, ottimizzazione SEO on-page e gestione siti corporate WordPress orientati alla generazione di lead B2B.',
        ],
      },
      {
        role: 'Web Content & E-commerce Manager',
        company: 'Bellelli Linea Ufficio S.r.l.',
        location: 'Viadana (MN)',
        period: 'Giu 2021 – Gen 2022',
        highlights: [
          "Performance E-commerce & Paid Media: gestione diretta di budget advertising da 5.000 a 12.000 €/mese nei picchi stagionali, mantenendo un ROAS stabilmente superiore al 200% (con picchi mensili fino all'800% su campagne ad alta efficienza).",
          'E-commerce Frontend, CRO & Technical SEO: gestione frontend e catalogo e-commerce aziendale (PHP) in collaborazione quotidiana con il team backend (Go) su UX/CRO, logiche applicative e SEO tecnica.',
        ],
      },
    ],
    skills: [
      {
        category: 'Advertising, Tracking & Analytics',
        items: ['Google Ads', 'Meta Ads', 'Google Tag Manager (GTM)', 'GA4', 'Search Console', 'Data Layer & Conversion API', 'Looker Studio', 'ROAS / CPL / LTV'],
      },
      {
        category: 'CRM, CRO & Marketing Automation',
        items: ['HubSpot (Certified)', 'Salesforce', 'Mailchimp (mc:edit)', 'Database Segmentation (~100k)', 'Lead Nurturing & Retention', 'Funnel CRO & A/B Testing'],
      },
      {
        category: 'Web Engineering & Technical SEO',
        items: ['JavaScript / TypeScript', 'Modern HTML & CSS', 'WebGL', 'Astro & MDX', 'Sanity CMS & Cloudflare', 'Magento, WordPress & PHP', 'Technical SEO & JSON-LD'],
      },
      {
        category: 'AI, CAD/CAM & Process Automation',
        items: ['MCP Server (C#/.NET)', 'Python / PySide6 / ONNX', 'OpenCV & ReportLab', 'Open CASCADE & FreeCAD', 'iLogic / VB.NET', 'Playwright Publishing', 'Logiche ERP / MES'],
      },
    ],
    education: [
      {
        title: 'Gestione del magazzino con software ERP e applicazione MES',
        institution: 'CNA Formazione Emilia-Romagna',
        period: 'Giugno 2025 · 21 ore',
        details: 'Focus meccanica e meccatronica: integrazione digitale tra processi produttivi, distinte base e gestionali aziendali.',
      },
      {
        title: 'Laurea Magistrale in Advertising, Digital Communication and Creative Processes',
        institution: 'Università degli Studi di Modena e Reggio Emilia (UNIMORE)',
        period: '2017 – 2020',
      },
    ],
    certifications: ['HubSpot Inbound Marketing', 'Cybersecurity e Tutela del Brand'],
    languages: ['Italiano (Madrelingua)', 'Inglese (C1 – Fluente)'],
  },
  en: {
    name: 'Pierangelo Sabatino',
    headline: 'Marketing Technologist · Performance Marketing, CRM & AI Process Automation',
    location: 'Guastalla (RE), Italy',
    email: 'pierangelo.sabatino@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pierangelosabatino/',
    github: 'https://github.com/D1776-2',
    summary:
      'Marketing Technologist and Digital Marketing Specialist with 5+ years of B2B and e-commerce experience at the intersection of performance marketing, CRM, web engineering, and enterprise process automation. I combine hands-on paid acquisition, tracking architecture (GTM, GA4, Data Layer), and ~100,000-contact CRM operations with end-to-end software development—from 3D web configurators and LLM/MCP integrations to CAD/BOM ERP/MES validators—to bridge marketing, engineering, and operations.',
    experience: [
      {
        role: 'Digital Marketing & Automation Specialist',
        company: 'Utek S.r.l.',
        location: 'Cadelbosco di Sopra (RE), Italy',
        period: 'Apr 2024 – Present',
        highlights: [
          'B2B Performance & CRO: restructured 3 core Google Ads campaigns targeting industrial engineering audiences, achieving 10x traffic and impression growth while maintaining an on-target ~€300 CPL on high-intent B2B leads.',
          'Technical SEO & Email Automation: evolved the Magento technical SEO audit into an automated weekly monitoring pipeline (Google Apps Script, GSC/GA4 APIs, AI-assisted prioritization; 29 technical checks passed); built B2B editorial workflows and Outlook-safe Mailchimp modular templates (mc:edit) with Playwright visual QA.',
          'Vendor Management: directed external agencies and technical consultants across scoping, timelines, performance, and digital budgets.',
          'MarTech, Applied AI & Process Automation: iterated the parametric 3D web configurator through v64 (Manuals module, reserved area, v63 security audit), custom LLM ↔ Autodesk Inventor MCP server (48 checks), CAD/BOM → ERP/CAM validation pipeline (119 XML rules, 162 auto tests, 1,212 tubes at zero delta), offline ONNX desktop tooling (v1.3.3, -62% DXF vertices), AI-ready Design System v1.0, and serverless/offline operational web apps.',
        ],
        relatedSlugs: [
          'parametric-3d-web-configurator',
          'mcp-server-llm-cad-inventor',
          'cad-bom-validation-erp-mes',
          'desktop-ai-cad-shadowboard-depths',
          'automated-technical-manuals-step',
          'b2b-performance-crm-technical-seo',
          'operations-webapps-logistics-weights-hr',
        ],
      },
      {
        role: 'Marketing Technology & CRM Specialist',
        company: 'Maletti S.p.A.',
        location: 'Scandiano (RE), Italy',
        period: 'Mar 2023 – Apr 2024',
        highlights: [
          'Global CRM & Marketing Automation: led advanced HubSpot administration across a global B2B distributor database scaled from 70,000+ to nearly 100,000 contacts, architecting segmentation, customer journey maps, and automated nurturing/reactivation workflows.',
          'Data Analytics & Reporting: built live Looker Studio dashboards unifying HubSpot, GA4, and Google Ads data to give leadership real-time commercial funnel visibility.',
          'Campaigns & Trade Shows: planned and ran digital campaigns (+15% engagement) and data-driven reporting supporting product launches and international exhibitions.',
        ],
      },
      {
        role: 'Technical Marketing & Digital Content Specialist',
        company: 'Selta - Digitalplatforms S.p.A.',
        location: 'Cadeo (PC), Italy',
        period: 'Mar 2022 – Feb 2023',
        highlights: [
          'B2B LinkedIn Growth & Technical Editorial: grew the corporate LinkedIn presence from a few hundred to several thousand followers (+20% qualified monthly audience) by authoring technical series translating network and energy-distribution infrastructure technologies for business decision-makers.',
          'Salesforce Email Campaigns & Corporate SEO: planned and executed monthly Salesforce email campaigns, on-page SEO, and WordPress corporate website management aligned with B2B inbound conversion goals.',
        ],
      },
      {
        role: 'Web Content & E-commerce Manager',
        company: 'Bellelli Linea Ufficio S.r.l.',
        location: 'Viadana (MN), Italy',
        period: 'Jun 2021 – Jan 2022',
        highlights: [
          'E-commerce Paid Acquisition & ROAS: managed €5,000–€12,000/month in seasonal advertising spend, consistently sustaining >200% ROAS (with high-efficiency monthly peaks reaching 800% ROAS).',
          'E-commerce Frontend, CRO & Technical SEO: owned corporate e-commerce frontend and product catalog (PHP) alongside backend Go engineers to improve UX/CRO, application logic, and technical SEO.',
        ],
      },
    ],
    skills: [
      {
        category: 'Advertising, Tracking & Analytics',
        items: ['Google Ads', 'Meta Ads', 'Google Tag Manager (GTM)', 'GA4', 'Search Console', 'Data Layer & Conversion API', 'Looker Studio', 'ROAS / CPL / LTV'],
      },
      {
        category: 'CRM, CRO & Marketing Automation',
        items: ['HubSpot (Certified)', 'Salesforce', 'Mailchimp (mc:edit)', 'Database Segmentation (~100k)', 'Lead Nurturing & Retention', 'Funnel CRO & A/B Testing'],
      },
      {
        category: 'Web Engineering & Technical SEO',
        items: ['JavaScript / TypeScript', 'Modern HTML & CSS', 'WebGL', 'Astro & MDX', 'Sanity CMS & Cloudflare', 'Magento, WordPress & PHP', 'Technical SEO & JSON-LD'],
      },
      {
        category: 'AI, CAD/CAM & Process Automation',
        items: ['MCP Server (C#/.NET)', 'Python / PySide6 / ONNX', 'OpenCV & ReportLab', 'Open CASCADE & FreeCAD', 'iLogic / VB.NET', 'Playwright Publishing', 'ERP / MES Workflows'],
      },
    ],
    education: [
      {
        title: 'Warehouse Management with ERP Software & MES Applications',
        institution: 'CNA Formazione Emilia-Romagna',
        period: 'June 2025 · 21 hours',
        details: 'Mechanical and mechatronics focus: digital alignment between shop-floor production, BOMs, and ERP systems.',
      },
      {
        title: 'M.Sc. in Advertising, Digital Communication and Creative Processes',
        institution: 'University of Modena and Reggio Emilia (UNIMORE)',
        period: '2017 – 2020',
      },
    ],
    certifications: ['HubSpot Inbound Marketing', 'Cybersecurity & Brand Protection'],
    languages: ['Italian (Native)', 'English (C1 – Fluent)'],
  },
};
