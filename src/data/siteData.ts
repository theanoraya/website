export type IconName =
  | 'Building2'
  | 'Users'
  | 'ShoppingBag'
  | 'GraduationCap'
  | 'HeartPulse'
  | 'MessageSquare'
  | 'CalendarCheck'
  | 'Briefcase'
  | 'BarChart3'
  | 'Cpu'
  | 'Bot'
  | 'Workflow'
  | 'Megaphone'
  | 'Share2'
  | 'Code2'
  | 'Smartphone'
  | 'Cloud'
  | 'TrendingUp'
  | 'Layers'
  | 'ShieldCheck'
  | 'ShieldAlert'
  | 'Lock'
  | 'KeyRound';

export type ProductCategory =
  | 'All'
  | 'Business & Ops'
  | 'Customer & Growth'
  | 'AI & Automation'
  | 'Cybersecurity'
  | 'Industry Suites';

export type ServiceCategory =
  | 'All'
  | 'AI & Automation'
  | 'Custom Development'
  | 'Marketing & Growth'
  | 'Cybersecurity'
  | 'Cloud & Infrastructure';

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<ProductCategory, 'All'>;
  replaces: string;
  description: string;
  highlights: string[];
  deploymentTime: string;
  idealFor: string;
  pricingModel: string;
  iconName: IconName;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'All'>;
  tagline: string;
  description: string;
  features: string[];
  deliverables: string[];
  timeline: string;
  idealFor: string;
  iconName: IconName;
}

export const HERO_METRICS = [
  { label: 'Delivery Coverage', value: 'India & Global' },
  { label: 'Platform Uptime SLA', value: '99.9%' },
  { label: 'Faster Launch Cycle', value: '3x Speed' },
  { label: 'Client Retention', value: '96%' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'anoraya-erp',
    name: 'Anoraya ERP',
    tagline: 'Enterprise accounting, inventory, GST billing & supply chain suite.',
    category: 'Business & Ops',
    replaces: 'Replaces Zoho Books / SAP / Tally',
    description:
      'A dedicated, cloud-hosted ERP suite deployed on your own cloud and domain. Manage multi-branch inventory, BOM manufacturing, procurement, and GST-compliant invoicing with zero per-user licensing fees.',
    highlights: [
      'GST invoicing, e-Way bills & multi-currency accounting',
      'Real-time batch inventory, BOM & vendor portals',
      '100% source & database ownership with zero per-seat tax',
    ],
    deploymentTime: '2–4 Weeks',
    idealFor: 'Manufacturers, Distributors, Multi-branch SMEs',
    pricingModel: 'One-Time Setup + Optional AMC',
    iconName: 'Building2',
  },
  {
    id: 'anoraya-crm',
    name: 'Anoraya CRM',
    tagline: 'Modern visual deal pipelines, lead scoring & omnichannel client tracking.',
    category: 'Customer & Growth',
    replaces: 'Replaces HubSpot / Salesforce / Pipedrive',
    description:
      'A sleek enterprise CRM workspace tailored to your sales motion. Capture leads from web forms and WhatsApp, automate follow-ups, and track revenue forecasts without expensive per-rep subscriptions.',
    highlights: [
      'Kanban deal pipelines with custom fields & stages',
      'Two-way email, WhatsApp & calendar synchronization',
      'Role-based permissions for regional & global sales teams',
    ],
    deploymentTime: '1–2 Weeks',
    idealFor: 'B2B Agencies, SaaS, Real Estate & Consulting',
    pricingModel: 'Unlimited Users • Self-Hosted',
    iconName: 'Users',
  },
  {
    id: 'anoraya-social-studio',
    name: 'Anoraya Social Studio',
    tagline: 'Unified social media scheduling, AI captioning & multi-brand publishing.',
    category: 'Customer & Growth',
    replaces: 'Replaces Hootsuite / Buffer / Sprout',
    description:
      'Take full control of your social media calendar with an enterprise publishing suite. Schedule posts across LinkedIn, Instagram, X, and YouTube, generate AI captions, and manage client approvals in one place.',
    highlights: [
      'Unified calendar for Instagram, LinkedIn, X & YouTube',
      'AI post writer, hashtag optimizer & content repurposing',
      'Client approval links & engagement analytics dashboards',
    ],
    deploymentTime: '1 Week',
    idealFor: 'Marketing Agencies, D2C Brands, Creator Teams',
    pricingModel: 'Unlimited Channels • Custom Branded',
    iconName: 'Share2',
  },
  {
    id: 'anoraya-ai-workspace',
    name: 'Anoraya AI Workspace',
    tagline: 'Private ChatGPT & internal RAG knowledge assistant under your brand.',
    category: 'AI & Automation',
    replaces: 'Replaces ChatGPT Team / Perplexity Pro',
    description:
      'Give your organization a secure, private AI workspace connected to your PDFs, SOPs, and databases. Run OpenAI, Claude, or local open-weights models with zero third-party training on your data.',
    highlights: [
      'Private RAG search over company docs, PDFs & wikis',
      'Multi-model switching (GPT, Claude, Gemini, Ollama)',
      'SSO, audit logs & department-level access controls',
    ],
    deploymentTime: '1–2 Weeks',
    idealFor: 'Enterprises, Legal/CA Firms, Tech Teams',
    pricingModel: 'Private Cloud • Zero Data Leakage',
    iconName: 'Bot',
  },
  {
    id: 'anoraya-flow',
    name: 'Anoraya Flow',
    tagline: 'Visual AI agent & workflow automation engine with 400+ integrations.',
    category: 'AI & Automation',
    replaces: 'Replaces Zapier / Make.com',
    description:
      'Automate lead routing, invoice syncing, WhatsApp alerts, and multi-step AI agents without paying per-task fees. Deployed on your infrastructure with full webhook and custom code support.',
    highlights: [
      '400+ native connectors (CRM, ERP, WhatsApp, Slack, Sheets)',
      'Visual AI agent nodes with memory & tool calling',
      'Unlimited workflow runs at fixed server cost',
    ],
    deploymentTime: '1 Week',
    idealFor: 'Ops Teams, Agencies, High-Volume Businesses',
    pricingModel: 'Unlimited Executions • Self-Hosted',
    iconName: 'Workflow',
  },
  {
    id: 'anoraya-commerce',
    name: 'Anoraya Commerce',
    tagline: 'Headless D2C & B2B storefront with UPI, Razorpay, Stripe & GST.',
    category: 'Customer & Growth',
    replaces: 'Replaces Shopify Plus / WooCommerce',
    description:
      'Sub-second, conversion-engineered storefronts built on open headless commerce. Accept instant UPI, Razorpay, and international Stripe payments with zero transaction commissions.',
    highlights: [
      'UPI, Razorpay, Cashfree & global multi-currency Stripe',
      'Multi-warehouse inventory, GST rules & shipping labels',
      'Zero platform GMV fees with full storefront ownership',
    ],
    deploymentTime: '2–4 Weeks',
    idealFor: 'D2C Brands, Wholesale Portals, Exporters',
    pricingModel: '0% Transaction Fee • Custom Branded',
    iconName: 'ShoppingBag',
  },
  {
    id: 'anoraya-desk',
    name: 'Anoraya Desk',
    tagline: 'Omnichannel WhatsApp, live chat & email helpdesk with AI reply drafts.',
    category: 'Customer & Growth',
    replaces: 'Replaces Intercom / Freshdesk / Zendesk',
    description:
      'Unify WhatsApp Business, Instagram DMs, web live chat, and support email into one fast shared inbox. Includes SLA timers, automated ticket routing, and a branded self-service help center.',
    highlights: [
      'Unified inbox for WhatsApp, Email, Web Chat & Social',
      'AI reply suggestions, macro templates & SLA routing',
      'Branded knowledge base & CSAT feedback tracking',
    ],
    deploymentTime: '1–2 Weeks',
    idealFor: 'D2C Support, SaaS Teams, Service Desks',
    pricingModel: 'Unlimited Agents • Self-Hosted',
    iconName: 'MessageSquare',
  },
  {
    id: 'anoraya-book',
    name: 'Anoraya Book',
    tagline: 'Timezone-aware scheduling & pre-paid consultation booking platform.',
    category: 'Business & Ops',
    replaces: 'Replaces Calendly / Acuity',
    description:
      'Enterprise appointment infrastructure for consultants, clinics, and global teams. Accept Razorpay or Stripe payments at booking time and sync seamlessly with Google and Outlook calendars.',
    highlights: [
      'Automatic timezone detection & round-robin team routing',
      'Pre-paid consultations via Razorpay or Stripe',
      'Custom domain & embeddable website booking widgets',
    ],
    deploymentTime: '1 Week',
    idealFor: 'Consultants, Clinics, Legal/CA Firms, Agencies',
    pricingModel: 'Unlimited Bookings • Custom Domain',
    iconName: 'CalendarCheck',
  },
  {
    id: 'anoraya-hrms',
    name: 'Anoraya HR & Payroll',
    tagline: 'Automated payroll, PF/ESI/TDS compliance, attendance & onboarding.',
    category: 'Business & Ops',
    replaces: 'Replaces Keka / GreytHR / Darwinbox',
    description:
      'Complete people operations suite built for Indian statutory compliance and remote global teams. Automate monthly salary runs, leave approvals, expense claims, and employee self-service.',
    highlights: [
      'Indian PF, ESI, PT, TDS & Form 16 compliance built in',
      'Geo-fenced check-ins, shift rosters & leave workflows',
      'Automated payslips & performance appraisal cycles',
    ],
    deploymentTime: '2–3 Weeks',
    idealFor: 'Growing Startups, IT Services, Field Teams',
    pricingModel: 'No Per-Employee SaaS Tax',
    iconName: 'Briefcase',
  },
  {
    id: 'anoraya-bi',
    name: 'Anoraya BI',
    tagline: 'Executive analytics & embedded client dashboards from live databases.',
    category: 'AI & Automation',
    replaces: 'Replaces PowerBI / Tableau / Looker',
    description:
      'Turn scattered SQL databases, ERP tables, and Google Sheets into interactive decision dashboards. Schedule automated daily KPI digests straight to Slack, email, or WhatsApp.',
    highlights: [
      'Connect PostgreSQL, MySQL, Sheets & SaaS APIs',
      'Natural-language SQL querying & drill-down charts',
      'Automated WhatsApp/Slack KPI alerts for leadership',
    ],
    deploymentTime: '1–2 Weeks',
    idealFor: 'Founders, Finance Teams, Logistics & Ops',
    pricingModel: 'Unlimited Viewers • Self-Hosted',
    iconName: 'BarChart3',
  },
  {
    id: 'anoraya-academy',
    name: 'Anoraya Academy (LMS)',
    tagline: 'Branded coaching & corporate learning portal with live batches.',
    category: 'Industry Suites',
    replaces: 'Replaces Teachable / Kajabi / Graphy',
    description:
      'Launch your own branded online academy or corporate L&D hub. Supports DRM-protected video courses, live class batches, mock exams, automated fee collection, and verifiable certificates.',
    highlights: [
      'Course builder with video, PDFs & timed mock exams',
      'Live batch scheduling, attendance & fee reminders',
      'Student, instructor & parent portals on your domain',
    ],
    deploymentTime: '2–3 Weeks',
    idealFor: 'Coaching Institutes, EdTech, Corporate L&D',
    pricingModel: '0% Revenue Share • Custom Domain',
    iconName: 'GraduationCap',
  },
  {
    id: 'anoraya-clinic',
    name: 'Anoraya Clinic (HMS)',
    tagline: 'End-to-end OPD/IPD, EMR, lab reports & WhatsApp patient workflows.',
    category: 'Industry Suites',
    replaces: 'Replaces Practo Ray / Legacy HMS',
    description:
      'Unified digital backbone for clinics, diagnostic labs, and multi-specialty hospitals. Streamline patient registration, electronic medical records, e-prescriptions, pharmacy stock, and TPA billing.',
    highlights: [
      'OPD/IPD queue management, EMR & e-prescriptions',
      'Automated WhatsApp lab report & appointment alerts',
      'Pharmacy inventory & GST/insurance billing',
    ],
    deploymentTime: '3–5 Weeks',
    idealFor: 'Clinics, Diagnostic Centers, Hospitals',
    pricingModel: 'Full Data Ownership • HIPAA/DPDP Ready',
    iconName: 'HeartPulse',
  },
  {
    id: 'anoraya-siem',
    name: 'Anoraya SIEM & XDR',
    tagline: 'Self-hosted threat detection, endpoint monitoring & compliance alerts.',
    category: 'Cybersecurity',
    replaces: 'Replaces Splunk / Datadog Security',
    description:
      'Unified security information and event management (SIEM) and XDR deployed on your private infrastructure. Monitor servers, cloud workloads, and endpoints in real time without per-GB ingest fees.',
    highlights: [
      '24/7 intrusion detection, file integrity & log correlation',
      'Automated compliance dashboards (ISO 27001, SOC 2, DPDP)',
      'Instant Slack, email & WhatsApp security incident alerts',
    ],
    deploymentTime: '1–2 Weeks',
    idealFor: 'FinTech, SaaS Teams, Regulated Enterprises',
    pricingModel: 'Unlimited Endpoints • Zero Ingest Tax',
    iconName: 'ShieldAlert',
  },
  {
    id: 'anoraya-vault',
    name: 'Anoraya Vault',
    tagline: 'Zero-knowledge team password, API key & secret manager on your cloud.',
    category: 'Cybersecurity',
    replaces: 'Replaces 1Password / Bitwarden Enterprise',
    description:
      'Protect company credentials, SSH keys, and production secrets with a self-hosted, end-to-end encrypted vault. Enforce SSO, hardware 2FA, and granular team sharing with full audit trails.',
    highlights: [
      'Zero-knowledge AES-256 encryption with self-hosted control',
      'Role-based vaults, emergency access & credential rotation',
      'Browser extensions, mobile apps & CLI secret injection',
    ],
    deploymentTime: '3–5 Days',
    idealFor: 'Engineering Teams, Agencies, Compliance-First Orgs',
    pricingModel: 'Unlimited Seats • Private Cloud',
    iconName: 'KeyRound',
  },
  {
    id: 'anoraya-zerotrust-vpn',
    name: 'Anoraya ZeroTrust Mesh',
    tagline: 'Encrypted WireGuard mesh VPN & private access for distributed teams.',
    category: 'Cybersecurity',
    replaces: 'Replaces Tailscale / Cisco AnyConnect',
    description:
      'Connect remote engineers, branch offices, and private cloud servers over a fast, encrypted peer-to-peer WireGuard mesh. Eliminate exposed SSH/database ports with identity-based access rules.',
    highlights: [
      'Sub-millisecond WireGuard tunnels across laptops & servers',
      'SSO authentication with device posture & ACL policies',
      'Private DNS & zero exposed public database ports',
    ],
    deploymentTime: '1 Week',
    idealFor: 'Remote Tech Teams, Multi-Branch Businesses',
    pricingModel: 'Unlimited Devices • Self-Hosted',
    iconName: 'Lock',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-agents-rag',
    title: 'AI Agents, RAG & LLM Engineering',
    shortTitle: 'AI Agents & RAG',
    category: 'AI & Automation',
    tagline: 'Production AI copilots, WhatsApp/voice bots & private document intelligence.',
    description:
      'We design and deploy reliable AI systems grounded in your business data—from customer-facing WhatsApp support agents to internal RAG assistants that search contracts, SOPs, and databases in seconds.',
    features: [
      'Custom RAG pipelines with vector search & citation accuracy',
      'Autonomous AI support & lead-qualification WhatsApp bots',
      'OCR & intelligent document extraction for invoices & KYC',
      'Evaluation harnesses, guardrails & cost-optimized model routing',
    ],
    deliverables: ['Production AI Pipeline', 'Admin & Prompt Console', 'API & Webhook Integration'],
    timeline: '2–5 Weeks',
    idealFor: 'Enterprises, SaaS, Support-Heavy Teams',
    iconName: 'Bot',
  },
  {
    id: 'custom-software-saas',
    title: 'Custom Software & SaaS Development',
    shortTitle: 'Custom Software',
    category: 'Custom Development',
    tagline: 'Full-stack web platforms, multi-tenant SaaS & internal portals built to scale.',
    description:
      'When off-the-shelf tools cannot match your competitive edge, our senior engineers architect bespoke React, Next.js, Node.js, and Python applications with clean APIs and complete source ownership.',
    features: [
      'Multi-tenant SaaS architecture with Stripe & Razorpay billing',
      'High-speed React, TypeScript & Next.js web applications',
      'Scalable REST/GraphQL APIs with PostgreSQL & Redis',
      'Complete source code ownership with CI/CD pipelines',
    ],
    deliverables: ['System Architecture', 'Full-Stack Web Platform', 'Automated Test & CI/CD'],
    timeline: '4–10 Weeks',
    idealFor: 'Funded Startups, B2B SaaS, Enterprises',
    iconName: 'Code2',
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing & Content Automation',
    shortTitle: 'Social Media & Growth',
    category: 'Marketing & Growth',
    tagline: 'Multi-channel social growth, AI content pipelines & brand authority.',
    description:
      'Combine creative strategy with automated publishing infrastructure. We build your content engine across LinkedIn, Instagram, X, and YouTube—turning founder insights and product updates into consistent inbound leads.',
    features: [
      'Content calendar strategy, hooks & short-form video scripts',
      'Automated multi-platform scheduling & AI repurposing workflows',
      'Community management, DM automation & lead capture funnels',
      'Monthly reach, engagement & attribution reporting',
    ],
    deliverables: ['30-Day Content Engine', 'Automated Publishing Setup', 'Growth Analytics'],
    timeline: 'Ongoing / Monthly',
    idealFor: 'D2C Brands, B2B Founders, Coaching & SaaS',
    iconName: 'Megaphone',
  },
  {
    id: 'performance-seo-growth',
    title: 'Performance Marketing, SEO & Lead Gen',
    shortTitle: 'Performance & SEO',
    category: 'Marketing & Growth',
    tagline: 'High-converting landing pages, technical SEO & Meta/Google ad funnels.',
    description:
      'Drive measurable pipeline with conversion-focused landing pages, technical SEO optimization, and Meta/Google ad campaigns wired directly into your CRM and WhatsApp follow-up sequences.',
    features: [
      'Technical SEO, schema markup & high-intent content clusters',
      'Conversion-engineered landing pages with A/B testing',
      'Meta, LinkedIn & Google Ads setup with server-side CAPI tracking',
      'Direct CRM & WhatsApp instant lead-nurture integration',
    ],
    deliverables: ['SEO Audit & Roadmap', 'Landing Page Suite', 'Ad & Attribution Funnel'],
    timeline: '2–4 Weeks',
    idealFor: 'E-Commerce, Clinics, B2B Services',
    iconName: 'TrendingUp',
  },
  {
    id: 'mobile-app-engineering',
    title: 'Mobile App Development (iOS & Android)',
    shortTitle: 'Mobile Apps',
    category: 'Custom Development',
    tagline: 'Cross-platform mobile apps with offline-first sync & instant UPI/Stripe.',
    description:
      'Launch polished iOS and Android applications from a unified codebase. Engineered for field teams, D2C shoppers, patients, and students with push notifications, biometrics, and smooth animations.',
    features: [
      'React Native & Flutter apps for iOS and Android stores',
      'Offline-first local sync for field sales & logistics teams',
      'Native UPI, Razorpay, Apple Pay & Stripe checkout',
      'App Store & Play Store compliance, release & monitoring',
    ],
    deliverables: ['iOS & Android Builds', 'Backend API Sync', 'Store Launch Support'],
    timeline: '5–9 Weeks',
    idealFor: 'D2C Brands, Logistics, EdTech & Healthcare',
    iconName: 'Smartphone',
  },
  {
    id: 'enterprise-platform-customization',
    title: 'Enterprise Platform Customization & Deployment',
    shortTitle: 'Platform Customization',
    category: 'Cloud & Infrastructure',
    tagline: 'Tailor, brand & launch enterprise software modules around your exact workflows.',
    description:
      'Skip months of ground-up R&D. We deploy our proven enterprise software foundations, apply your brand identity, build custom modules or multi-tenant billing, and hand you a production-ready platform.',
    features: [
      'Complete UI branding, custom domains & dedicated transactional emails',
      'Multi-tenant SaaS architecture with Stripe & Razorpay subscriptions',
      'Custom module development & regional compliance (GST/GDPR)',
      'Zero vendor lock-in with clean upgrade & maintenance paths',
    ],
    deliverables: ['Branded Enterprise Platform', 'Custom Modules & Billing', 'Documentation & Handover'],
    timeline: '2–5 Weeks',
    idealFor: 'Agencies, SaaS Founders, Enterprises',
    iconName: 'Layers',
  },
  {
    id: 'workflow-api-integration',
    title: 'Workflow & API Integration Engineering',
    shortTitle: 'API & Integrations',
    category: 'AI & Automation',
    tagline: 'Connect ERP, CRM, WhatsApp, payment gateways & legacy systems seamlessly.',
    description:
      'Eliminate manual CSV exports and copy-paste errors. We build resilient webhook bridges, ETL pipelines, and automated business workflows connecting all your internal and third-party tools.',
    features: [
      'WhatsApp Business API, Razorpay, Stripe & Tally/Zoho bridges',
      'Automated invoice, order & inventory sync across platforms',
      'Idempotent webhooks with retry queues & error alerting',
      'Legacy database migration with zero-downtime cutover',
    ],
    deliverables: ['Integration Pipelines', 'Error Monitoring', 'API Documentation'],
    timeline: '1–3 Weeks',
    idealFor: 'Multi-Tool Operations, Finance & E-Commerce',
    iconName: 'Workflow',
  },
  {
    id: 'cloud-devops-selfhosting',
    title: 'Cloud, DevOps & Self-Hosted Infrastructure',
    shortTitle: 'Cloud & DevOps',
    category: 'Cloud & Infrastructure',
    tagline: 'Hardened Docker/Kubernetes deployments with automated backups & 99.9% SLA.',
    description:
      'Run your enterprise platforms and custom apps reliably on AWS, DigitalOcean, or Hetzner at predictable infrastructure costs. We handle containerization, SSL, zero-downtime CI/CD, and 24/7 uptime monitoring.',
    features: [
      'Docker & Kubernetes setup on AWS, Hetzner, or DigitalOcean',
      'Automated encrypted database backups & disaster recovery',
      'Cloudflare WAF, SSL, rate limiting & server hardening',
      'Proactive uptime alerts, log aggregation & monthly AMC',
    ],
    deliverables: ['Hardened Cloud Infra', 'Automated Backup & CI/CD', 'Monitoring Dashboard'],
    timeline: '1–2 Weeks',
    idealFor: 'Self-Hosted Teams, High-Traffic Apps',
    iconName: 'Cloud',
  },
  {
    id: 'vapt-security-audits',
    title: 'VAPT, Penetration Testing & Security Audits',
    shortTitle: 'VAPT & Audits',
    category: 'Cybersecurity',
    tagline: 'Web, mobile, API & cloud penetration testing with actionable remediation.',
    description:
      'Identify and fix critical vulnerabilities before attackers do. Our security engineers conduct manual and automated VAPT across web apps, APIs, and cloud environments with executive and developer-ready reports.',
    features: [
      'OWASP Top 10 & API security penetration testing',
      'Source code review, auth/RBAC & payment flow auditing',
      'CERT-In, SOC 2, ISO 27001 & DPDP readiness assessments',
      'Guided remediation & complimentary re-testing certification',
    ],
    deliverables: ['Detailed VAPT Report', 'Patch & Remediation Plan', 'Re-Test Security Certificate'],
    timeline: '1–3 Weeks',
    idealFor: 'FinTech, Healthcare, SaaS & D2C Platforms',
    iconName: 'ShieldCheck',
  },
  {
    id: 'zerotrust-soc-hardening',
    title: 'Zero-Trust Cloud & SOC Hardening',
    shortTitle: 'Zero-Trust & SOC',
    category: 'Cybersecurity',
    tagline: 'WAF protection, SIEM alerting, IAM hardening & incident response readiness.',
    description:
      'Lock down your production servers, databases, and employee access with enterprise-grade zero-trust controls. We deploy private VPN meshes, SIEM monitoring, and automated backup isolation.',
    features: [
      'Cloudflare WAF, DDoS mitigation & rate-limit policies',
      'SIEM log monitoring with real-time anomaly alerting',
      'IAM least-privilege policies, SSH/VPN hardening & secret rotation',
      'Immutable offsite backups & ransomware recovery drills',
    ],
    deliverables: ['Hardened Network Topology', 'SIEM & Alerting Setup', 'Incident Response Playbook'],
    timeline: '1–2 Weeks',
    idealFor: 'Growing Enterprises, Regulated Industries',
    iconName: 'ShieldAlert',
  },
];

export const HERO_SECTORS = [
  'Indian Enterprises',
  'Global Startups',
  'Healthcare Clinics',
  'D2C & Retail Brands',
  'EdTech Academies',
  'Modern Teams',
];

export const TRUST_PARTNERS = [
  'FinBridge UK',
  'ArogyaCare India',
  'Prana Botanicals',
  'Sankalp Academy',
  'Apex Precision',
  'CloudPulse SG',
  'Razorpay Ready',
  'Stripe Global',
  'GST Compliant',
  'AWS & Cloud Native',
];

export const INDUSTRIES_BENTO = [
  {
    num: '01',
    name: 'Healthcare & Clinics',
    desc: 'End-to-end OPD/IPD, EMR, diagnostic lab portals, and automated WhatsApp patient updates.',
    span: 'wide',
    iconName: 'HeartPulse',
  },
  {
    num: '02',
    name: 'D2C Retail & E-Commerce',
    desc: 'Sub-second headless storefronts with UPI, Razorpay, Stripe, and multi-warehouse sync.',
    span: 'wide',
    iconName: 'ShoppingBag',
  },
  {
    num: '03',
    name: 'EdTech & Coaching',
    desc: 'Branded academies with live batches, mock exams, and verifiable certificates.',
    span: 'narrow',
    iconName: 'GraduationCap',
  },
  {
    num: '04',
    name: 'Manufacturing & Supply',
    desc: 'GST-ready ERP covering BOM, procurement, batch inventory, and shop-floor BI.',
    span: 'narrow',
    iconName: 'Factory',
  },
  {
    num: '05',
    name: 'B2B SaaS & Agencies',
    desc: 'Visual CRM pipelines, omnichannel helpdesks, and timezone-aware paid booking.',
    span: 'narrow',
    iconName: 'Briefcase',
  },
  {
    num: '06',
    name: 'Finance & Advisory',
    desc: 'Automated client onboarding, compliance workflows, and executive KPI reporting.',
    span: 'wide',
    iconName: 'Landmark',
  },
  {
    num: '07',
    name: 'Custom & Emerging Tech',
    desc: 'Bespoke web, mobile apps, and AI document/support automation built for your niche.',
    span: 'wide',
    iconName: 'Cpu',
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    num: '01',
    title: 'India-First & Global Ready',
    description:
      'Seamless support for GST, UPI, and IST alongside international Stripe billing, GDPR-aware architecture, and US/EU timezone overlap.',
    span: 'wide',
    iconName: 'Globe',
  },
  {
    num: '02',
    title: '3x Faster Deployment',
    description:
      'Proven enterprise foundations customized around your brand so you launch in weeks instead of waiting six months.',
    span: 'wide',
    iconName: 'Zap',
  },
  {
    num: '03',
    title: 'Full Source Ownership',
    description:
      'Your domain, your cloud infrastructure, and zero per-seat vendor lock-in.',
    span: 'narrow',
    iconName: 'Code2',
  },
  {
    num: '04',
    title: 'Outcome-Focused Engineering',
    description:
      'Every module is tied to measurable KPIs: faster checkouts, lower stockouts, and higher conversion.',
    span: 'narrow',
    iconName: 'TrendingUp',
  },
  {
    num: '05',
    title: 'Security & Compliance First',
    description:
      'Role-based access control, encrypted pipelines, and automated backups from day one.',
    span: 'narrow',
    iconName: 'ShieldCheck',
  },
] as const;

export const FAQS = [
  {
    q: 'Do you work with both Indian businesses and international clients?',
    a: 'Yes. We serve SMEs, clinics, institutes, and D2C brands across India with GST-compliant invoicing and UPI/Razorpay integrations, while partnering with startups and agencies in the US, UK, EU, and APAC with USD/EUR billing and overlapping work hours.',
  },
  {
    q: 'How fast can you launch a customized ERP, CRM, LMS, or E-commerce platform?',
    a: 'Most branded platform deployments (CRM, Booking, Helpdesk, LMS, or D2C storefronts) go live in 2–4 weeks. Full multi-branch ERP or custom AI/mobile builds typically launch in 4–8 weeks.',
  },
  {
    q: 'Do we own the platform and avoid recurring per-user SaaS fees?',
    a: 'Yes. We deploy your software under your own brand, domain, and cloud account so you scale your team and customers without escalating per-seat licensing taxes.',
  },
  {
    q: 'Can you integrate WhatsApp Business, Tally/GST, Razorpay, and Stripe?',
    a: 'Absolutely. We routinely integrate WhatsApp notifications, Razorpay/UPI, Stripe, Google/Outlook calendars, and existing accounting or database systems.',
  },
  {
    q: 'What does post-launch support look like?',
    a: 'Every launch includes team training, documentation, and a post-launch warranty window, with optional monthly SLA retainers for new features, monitoring, and scaling.',
  },
];

export const ENGINEERING_PILLARS = [
  {
    title: 'Rapid Time-to-Market',
    description:
      'We combine battle-tested architectural foundations with bespoke engineering so you launch in weeks, not years.',
  },
  {
    title: 'India + Global Readiness',
    description:
      'Built-in support for GST, UPI, and IST workflows alongside GDPR-aware architecture, Stripe, and global timezone overlap.',
  },
  {
    title: 'Full Ownership, Zero Lock-In',
    description:
      'Your brand, your domain, your cloud infrastructure, and full source-level control without per-seat SaaS tax.',
  },
  {
    title: 'Enterprise-Grade Security',
    description:
      'Role-based access control, encrypted data pipelines, automated backups, and hardened cloud deployments.',
  },
];

export const INDUSTRIES = [
  { name: 'Healthcare & Clinics', desc: 'HMS, EMR, diagnostics & telehealth portals' },
  { name: 'EdTech & Coaching', desc: 'LMS, live cohorts, exams & certifications' },
  { name: 'Retail & D2C Brands', desc: 'High-speed storefronts, UPI & global shipping' },
  { name: 'Manufacturing & Supply', desc: 'BOM, inventory, procurement & GST ERP' },
  { name: 'B2B SaaS & Agencies', desc: 'CRM, booking, helpdesk & client portals' },
  { name: 'Finance & Advisory', desc: 'Secure workflows, BI & compliance automation' },
];

export const DELIVERY_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Blueprint',
    description:
      'We map your operational workflows, compliance needs (Indian or international), and target KPIs into a clear technical blueprint.',
  },
  {
    step: '02',
    title: 'Brand & Architecture Setup',
    description:
      'We configure your core platform, design a cohesive UI matching your brand identity, and provision secure cloud infrastructure.',
  },
  {
    step: '03',
    title: 'Custom Engineering & Integrations',
    description:
      'Our engineers build custom modules, connect payment gateways (UPI/Razorpay/Stripe), WhatsApp APIs, and migrate your existing data.',
  },
  {
    step: '04',
    title: 'Launch, Training & Scale',
    description:
      'We run end-to-end QA, train your team, and provide ongoing SLA support as your users and revenue grow.',
  },
];

