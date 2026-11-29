export const SITE_URL = 'https://theanoraya.com';
export const SITE_NAME = 'Anoraya';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.svg`;
export const DEFAULT_LOCALE = 'en_US';

export interface RouteSeoConfig {
  path: string;
  canonicalPath?: string;
  title: string;
  description: string;
  keywords: string[];
  ogType?: 'website' | 'article';
  noindex?: boolean;
  breadcrumbName: string;
  schemaType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'Service';
  serviceCategory?: string;
}

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Anoraya',
  legalName: 'Anoraya Technologies',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-light.svg`,
  email: 'hello@theanoraya.com',
  telephone: '+91-87009-14636',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New Delhi',
    addressCountry: 'IN',
  },
  areaServed: ['IN', 'US', 'GB', 'EU', 'AE'],
  sameAs: [
    'https://www.linkedin.com/company/anoraya',
    'https://github.com/anoraya',
  ],
  description:
    'Multi-division enterprise technology, cybersecurity, AI engineering, cloud DevSecOps, and growth infrastructure group headquartered in India.',
};

export const WEBSITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  publisher: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
  },
};

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': {
    path: '/',
    title: 'Anoraya — Enterprise Engineering, Security, AI & Growth Infrastructure',
    description:
      'Anoraya is a multi-division enterprise technology group delivering production AI systems, cybersecurity & VAPT, custom SaaS platforms, cloud DevSecOps, and revenue growth engineering.',
    keywords: [
      'Anoraya',
      'enterprise software engineering',
      'AI engineering studio',
      'cybersecurity VAPT',
      'cloud DevSecOps',
      'custom SaaS development',
      'India global engineering',
    ],
    breadcrumbName: 'Home',
    schemaType: 'WebPage',
  },
  '/ai-studio': {
    path: '/ai-studio',
    title: 'Anoraya AI Studio — Autonomous AI Agents, RAG & LLM Systems',
    description:
      'Production AI engineering studio building private RAG knowledge bases, autonomous multi-agent workflows, LLM orchestration, and enterprise AI automation.',
    keywords: [
      'AI studio',
      'enterprise RAG',
      'autonomous AI agents',
      'LLM engineering',
      'private AI workspace',
      'Anoraya AI',
    ],
    breadcrumbName: 'AI Studio',
    schemaType: 'Service',
    serviceCategory: 'Artificial Intelligence & Automation Engineering',
  },
  '/engineering-ai': {
    path: '/engineering-ai',
    canonicalPath: '/ai-studio',
    title: 'Anoraya AI Studio — Autonomous AI Agents, RAG & LLM Systems',
    description:
      'Production AI engineering studio building private RAG knowledge bases, autonomous multi-agent workflows, LLM orchestration, and enterprise AI automation.',
    keywords: [
      'AI engineering',
      'enterprise RAG',
      'autonomous AI agents',
      'LLM orchestration',
      'Anoraya',
    ],
    breadcrumbName: 'AI Studio',
    schemaType: 'Service',
    serviceCategory: 'Artificial Intelligence & Automation Engineering',
  },
  '/security-cloud': {
    path: '/security-cloud',
    title: 'Anoraya Security & Cloud — VAPT Audits, Zero-Trust & Compliance',
    description:
      'Enterprise cybersecurity practice offering manual & automated VAPT penetration testing, cloud security posture management, SOC 2 / ISO 27001 readiness, and DevSecOps.',
    keywords: [
      'VAPT audit',
      'penetration testing',
      'cloud security',
      'Zero-Trust architecture',
      'SOC 2 compliance',
      'Anoraya Security',
    ],
    breadcrumbName: 'Security & Cloud',
    schemaType: 'Service',
    serviceCategory: 'Cybersecurity & Cloud Security',
  },
  '/software-saas': {
    path: '/software-saas',
    title: 'Anoraya Software & SaaS — Custom Enterprise Platforms & Product Engineering',
    description:
      'Full-stack custom software and multi-tenant SaaS engineering with Day-1 IP ownership, resilient APIs, modern React/TypeScript frontends, and zero vendor lock-in.',
    keywords: [
      'custom SaaS development',
      'enterprise software engineering',
      'multi-tenant SaaS',
      'full-stack product engineering',
      'Anoraya Software',
    ],
    breadcrumbName: 'Software & SaaS',
    schemaType: 'Service',
    serviceCategory: 'Custom Software & SaaS Engineering',
  },
  '/cloud-devops': {
    path: '/cloud-devops',
    title: 'Anoraya Cloud & DevSecOps — Kubernetes, Terraform & 99.9% Uptime SRE',
    description:
      'Cloud infrastructure and DevSecOps automation on AWS, GCP, and Azure using Terraform IaC, Kubernetes, hardened CI/CD pipelines, and 24/7 observability.',
    keywords: [
      'Cloud DevSecOps',
      'Terraform IaC',
      'Kubernetes engineering',
      'CI/CD automation',
      'SRE infrastructure',
      'Anoraya Cloud',
    ],
    breadcrumbName: 'Cloud & DevSecOps',
    schemaType: 'Service',
    serviceCategory: 'Cloud Infrastructure & DevSecOps',
  },
  '/growth': {
    path: '/growth',
    title: 'Anoraya Growth & Revenue — Technical SEO, Performance & Conversion Systems',
    description:
      'Data-driven growth engineering combining technical SEO, conversion rate optimization, RevOps CRM pipelines, and performance marketing infrastructure.',
    keywords: [
      'growth engineering',
      'technical SEO',
      'RevOps automation',
      'conversion optimization',
      'B2B growth systems',
      'Anoraya Growth',
    ],
    breadcrumbName: 'Growth & Revenue',
    schemaType: 'Service',
    serviceCategory: 'Revenue Growth & Digital Infrastructure',
  },
  '/products': {
    path: '/products',
    title: 'Enterprise Software Products — Self-Hosted ERP, CRM & AI Suites | Anoraya',
    description:
      'Explore Anoraya self-hosted enterprise products: Anoraya ERP, CRM, Social Studio, Private AI Workspace, and industry suites deployed on your own cloud with zero per-seat fees.',
    keywords: [
      'Anoraya ERP',
      'Anoraya CRM',
      'self-hosted enterprise software',
      'private AI workspace',
      'zero per-user licensing',
    ],
    breadcrumbName: 'Products',
    schemaType: 'CollectionPage',
  },
  '/services': {
    path: '/services',
    title: 'Enterprise Engineering & Security Services Catalog | Anoraya',
    description:
      'Browse Anoraya’s end-to-end services across AI automation, custom software development, cybersecurity VAPT, cloud DevOps, and digital growth engineering.',
    keywords: [
      'enterprise IT services',
      'custom software services',
      'AI automation services',
      'cybersecurity services',
      'cloud DevOps services',
    ],
    breadcrumbName: 'Services',
    schemaType: 'CollectionPage',
  },
  '/case-studies': {
    path: '/case-studies',
    title: 'Enterprise Case Studies — Engineering, Security & Growth ROI | Anoraya',
    description:
      'Verified client deployments across Engineering & AI, Security & Cloud, and Growth—inspecting problem statements, system architectures, and measurable ROI.',
    keywords: [
      'enterprise case studies',
      'AI deployment case study',
      'cybersecurity case study',
      'SaaS architecture ROI',
      'Anoraya clients',
    ],
    breadcrumbName: 'Case Studies',
    schemaType: 'CollectionPage',
  },
  '/delivery-model': {
    path: '/delivery-model',
    title: 'How We Work — Mutual NDA, Day-1 IP & SLA Delivery Model | Anoraya',
    description:
      'Predictable cross-border engineering governed by Mutual NDA, Day-1 client repository ownership, 4+ hour US/UK/EU/MENA overlap, and milestone-linked SLAs.',
    keywords: [
      'engineering delivery model',
      'Day-1 IP ownership',
      'cross-border engineering SLA',
      'dedicated engineering pods',
      'Anoraya delivery',
    ],
    breadcrumbName: 'Delivery Model',
    schemaType: 'WebPage',
  },
  '/about': {
    path: '/about',
    title: 'About Anoraya — Engineering Reliable Systems for India & Global Markets',
    description:
      'Learn about Anoraya Technologies—bridging Indian engineering excellence with global product standards to build secure, owned software platforms with zero vendor lock-in.',
    keywords: [
      'About Anoraya',
      'Anoraya Technologies',
      'India global software engineering',
      'enterprise technology group',
    ],
    breadcrumbName: 'About',
    schemaType: 'AboutPage',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Anoraya — Book a Strategy Call or Scope Your Project',
    description:
      'Connect with Anoraya’s global engineering desk in New Delhi (US, UK, EU & MENA overlap) for a Mutual NDA strategy call, VAPT audit, or custom build estimate.',
    keywords: [
      'contact Anoraya',
      'book strategy call',
      'enterprise software quote',
      'VAPT audit inquiry',
      'hello@theanoraya.com',
    ],
    breadcrumbName: 'Contact',
    schemaType: 'ContactPage',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy | Anoraya',
    description:
      'Read Anoraya Technologies’ Privacy Policy detailing how we collect, protect, and process personal and enterprise inquiry data.',
    keywords: ['Anoraya privacy policy', 'data protection', 'GDPR compliance'],
    breadcrumbName: 'Privacy Policy',
    schemaType: 'WebPage',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions | Anoraya',
    description:
      'Review the Terms and Conditions governing the use of Anoraya Technologies’ website, services, and enterprise engagements.',
    keywords: ['Anoraya terms and conditions', 'service terms', 'legal'],
    breadcrumbName: 'Terms & Conditions',
    schemaType: 'WebPage',
  },
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function getSeoForPath(pathname: string): RouteSeoConfig {
  const normalized = normalizePathname(pathname);
  return ROUTE_SEO[normalized] ?? ROUTE_SEO['/'];
}

export function buildStructuredData(seo: RouteSeoConfig): Record<string, unknown>[] {
  const canonicalUrl = `${SITE_URL}${seo.canonicalPath ?? seo.path}`;
  const schemas: Record<string, unknown>[] = [ORGANIZATION_JSON_LD, WEBSITE_JSON_LD];

  const pageSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': seo.schemaType ?? 'WebPage',
    name: seo.title,
    description: seo.description,
    url: canonicalUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  if (seo.schemaType === 'Service' && seo.serviceCategory) {
    pageSchema.serviceType = seo.serviceCategory;
    pageSchema.provider = {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    };
    pageSchema.areaServed = ['IN', 'US', 'GB', 'EU', 'AE'];
  }

  schemas.push(pageSchema);

  if (seo.path !== '/') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: seo.breadcrumbName,
          item: canonicalUrl,
        },
      ],
    });
  }

  return schemas;
}

