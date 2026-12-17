export type Locale = 'it' | 'en';
export type Pillar = 'martech' | 'growth' | 'automation';

export const UI = {
  it: {
    siteTitle: 'Pierangelo Sabatino — Marketing Technologist & Automation Specialist',
    siteDescription:
      'Portfolio tecnico e collaterale interattivo del CV di Pierangelo Sabatino: digital marketing, MarTech, architetture web, AI e automazione dei processi aziendali.',
    skipToContent: 'Vai al contenuto principale',
    nav: {
      home: 'Panoramica',
      projects: 'Casi Studio',
      cv: 'CV & Esperienze',
      toggleTheme: 'Cambia tema chiaro/scuro',
      switchLang: 'EN',
      switchLangLabel: 'Passa alla versione inglese',
    },
    hero: {
      eyebrow: 'Marketing Technologist · Performance, MarTech & Process Automation',
      headline: 'Collego strategia di marketing, piattaforme web e automazione dei processi aziendali.',
      subhead:
        'Professionista in-house tra Digital Marketing data-driven (ADV B2B, CRO, CRM, SEO tecnica) e sviluppo di soluzioni operative (configuratori 3D web, integrazioni AI/MCP, pipeline CAD → ERP/MES). Questo sito raccoglie i casi studio e le evidenze tecniche a supporto del mio CV.',
      primaryCta: 'Esplora i casi studio',
      secondaryCta: 'Consulta il CV',
      metaLocation: 'Guastalla (RE), Italia',
      metaLanguages: 'IT Madrelingua · EN C1',
      metaAvailability: 'Profilo in-house / Enterprise',
    },
    lenses: {
      heading: 'Scegli una lente di lettura',
      subheading:
        'Ogni progetto può essere filtrato per area di competenza — i link con filtro (?focus=...) sono condivisibili direttamente nel CV per candidature mirate.',
      all: 'Tutti i progetti',
      martech: 'MarTech & Web Engineering',
      growth: 'Performance, CRM & SEO',
      automation: 'AI & Process Automation',
    },
    pillars: {
      martech: {
        label: 'MarTech & Web',
        title: 'MarTech, Web Engineering & Publishing',
        desc: 'Configuratori web 3D parametrici, architetture headless ad alte prestazioni (Astro, Cloudflare) e pipeline automatizzate per manuali tecnici e cataloghi.',
      },
      growth: {
        label: 'Performance, CRM & SEO',
        title: 'Performance ADV, CRM, CRO & Technical SEO',
        desc: 'Campagne Google Ads B2B, architetture di tracciamento (GTM, GA4, Data Layer), marketing automation su HubSpot/Mailchimp, audit SEO tecnici e dashboard Looker Studio.',
      },
      automation: {
        label: 'AI & Process Automation',
        title: 'AI Applicata, CAD/CAM & ERP/MES',
        desc: 'Integrazione LLM con CAD via server MCP custom, applicazioni desktop AI offline (ONNX/OpenCV), validatori BOM deterministici e integrazione processi verso ERP/MES.',
      },
    },
    projects: {
      featuredEyebrow: 'Evidenze selezionate',
      featuredTitle: 'Casi studio e sistemi sviluppati',
      featuredAllLink: 'Vedi archivio completo',
      archiveEyebrow: 'Archivio tecnico',
      archiveTitle: 'Casi studio multi-formato',
      archiveSubtitle:
        'Ogni scheda raccoglie contesto aziendale, architettura tecnica, metriche verificate e materiali multimediali revisionati nel rispetto della riservatezza.',
      readCaseStudy: 'Apri caso studio',
      emptyFilter: 'Nessun caso studio corrisponde al filtro selezionato.',
      backToProjects: 'Torna ai casi studio',
      roleLabel: 'Ruolo',
      periodLabel: 'Periodo',
      statusLabel: 'Stato',
      contextLabel: 'Contesto',
      stackHeading: 'Stack & Tecnologie (clicca per glossario)',
      confidentiality: {
        public: 'Progetto pubblico / personale',
        sanitized: 'Contenuti revisionati e anonimizzati per riservatezza aziendale',
        'architecture-only': 'Focus su architettura e metriche aggregate (asset proprietari esclusi)',
      },
      lightboxClose: 'Chiudi anteprima',
      lightboxZoomHint: 'Espandi a schermo intero',
    },
    cv: {
      eyebrow: 'Curriculum Vitae',
      title: 'Esperienza, competenze e formazione',
      subtitle:
        'Sintesi strutturata del mio percorso professionale. Ogni esperienza rimanda ai casi studio tecnici correlati per approfondire metodologie e risultati.',
      contactHeading: 'Contatti diretti',
      experienceHeading: 'Esperienza Professionale',
      skillsHeading: 'Competenze Tecniche & Stack',
      educationHeading: 'Formazione & Certificazioni',
      linkedCasesLabel: 'Casi studio correlati',
      privacyNote:
        'Per tutela della privacy, il recapito telefonico non è pubblicato online ed è disponibile nel CV PDF fornito in sede di candidatura.',
      downloadPdfBtn: 'Scarica CV PDF (2 pagine)',
      viewOtherPdf: 'Apri versione inglese (PDF)',
    },
    footer: {
      tagline: 'Collaterale tecnico del CV · Progettato con principi Modern Web Guidance',
      privacy: 'Nessun cookie di profilazione · Font self-hosted',
    },
  },
  en: {
    siteTitle: 'Pierangelo Sabatino — Marketing Technologist & Automation Specialist',
    siteDescription:
      'Technical portfolio and interactive CV companion of Pierangelo Sabatino: digital marketing, MarTech, modern web architectures, AI and enterprise process automation.',
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Overview',
      projects: 'Case Studies',
      cv: 'CV & Experience',
      toggleTheme: 'Toggle light/dark theme',
      switchLang: 'IT',
      switchLangLabel: 'Switch to Italian version',
    },
    hero: {
      eyebrow: 'Marketing Technologist · Performance, MarTech & Process Automation',
      headline: 'Bridging digital marketing strategy, web platforms, and enterprise process automation.',
      subhead:
        'In-house specialist combining data-driven Digital Marketing (B2B Paid Search, CRO, CRM, Technical SEO) with hands-on software & workflow engineering (3D web configurators, AI/MCP integrations, CAD → ERP/MES pipelines). This site hosts the technical case studies backing my CV.',
      primaryCta: 'Explore case studies',
      secondaryCta: 'View CV',
      metaLocation: 'Guastalla (RE), Italy',
      metaLanguages: 'IT Native · EN C1 Fluent',
      metaAvailability: 'In-house / Enterprise Role',
    },
    lenses: {
      heading: 'Choose a reading lens',
      subheading:
        'Filter projects by domain — filtered URLs (?focus=...) can be shared directly inside tailored CVs and job applications.',
      all: 'All projects',
      martech: 'MarTech & Web Engineering',
      growth: 'Performance, CRM & SEO',
      automation: 'AI & Process Automation',
    },
    pillars: {
      martech: {
        label: 'MarTech & Web',
        title: 'MarTech, Web Engineering & Publishing',
        desc: 'Parametric 3D web configurators, high-performance headless web architectures (Astro, Cloudflare), and automated technical manual & catalog pipelines.',
      },
      growth: {
        label: 'Performance, CRM & SEO',
        title: 'Performance ADV, CRM, CRO & Technical SEO',
        desc: 'B2B Google Ads campaigns, tracking architectures (GTM, GA4, Data Layer), HubSpot & Mailchimp automation, technical SEO audits, and Looker Studio dashboards.',
      },
      automation: {
        label: 'AI & Process Automation',
        title: 'Applied AI, CAD/CAM & ERP/MES',
        desc: 'Custom MCP server linking LLMs to Autodesk Inventor, offline desktop AI apps (ONNX/OpenCV), deterministic BOM validators, and ERP/MES process integration.',
      },
    },
    projects: {
      featuredEyebrow: 'Selected evidence',
      featuredTitle: 'Case studies & built systems',
      featuredAllLink: 'View full archive',
      archiveEyebrow: 'Technical archive',
      archiveTitle: 'Multi-format case studies',
      archiveSubtitle:
        'Each case study documents business context, system architecture, verified metrics, and media reviewed for corporate confidentiality.',
      readCaseStudy: 'Open case study',
      emptyFilter: 'No case studies match the selected filter.',
      backToProjects: 'Back to case studies',
      roleLabel: 'Role',
      periodLabel: 'Timeline',
      statusLabel: 'Status',
      contextLabel: 'Context',
      stackHeading: 'Stack & Technologies (click for glossary)',
      confidentiality: {
        public: 'Public / personal project',
        sanitized: 'Content reviewed and anonymized for corporate confidentiality',
        'architecture-only': 'Focused on architecture and aggregate metrics (proprietary assets excluded)',
      },
      lightboxClose: 'Close preview',
      lightboxZoomHint: 'Expand fullscreen',
    },
    cv: {
      eyebrow: 'Curriculum Vitae',
      title: 'Experience, capabilities & education',
      subtitle:
        'Structured overview of my career path. Each role links directly to related technical case studies for deeper methodology and evidence.',
      contactHeading: 'Direct contact',
      experienceHeading: 'Professional Experience',
      skillsHeading: 'Technical Skills & Stack',
      educationHeading: 'Education & Certifications',
      linkedCasesLabel: 'Related case studies',
      privacyNote:
        'For privacy protection, my phone number is kept off the public web and provided directly in the PDF CV during recruitment.',
      downloadPdfBtn: 'Download CV PDF (2 pages)',
      viewOtherPdf: 'Open Italian version (PDF)',
    },
    footer: {
      tagline: 'Interactive CV Companion · Built with Modern Web Guidance standards',
      privacy: 'Zero tracking cookies · Self-hosted fonts',
    },
  },
} as const;

export function getLocalizedPath(locale: Locale, route: 'home' | 'projects' | 'cv', slug?: string): string {
  if (locale === 'it') {
    if (route === 'home') return '/';
    if (route === 'cv') return '/cv/';
    return slug ? `/progetti/${slug}/` : '/progetti/';
  }
  if (route === 'home') return '/en/';
  if (route === 'cv') return '/en/cv/';
  return slug ? `/en/projects/${slug}/` : '/en/projects/';
}
