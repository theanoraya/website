export type ServiceCategory =
  | 'All'
  | 'Business Suites'
  | 'Industry Platforms'
  | 'Customer & Commerce'
  | 'AI & Custom Dev';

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
  iconName:
    | 'Building2'
    | 'Users'
    | 'ShoppingBag'
    | 'GraduationCap'
    | 'HeartPulse'
    | 'MessageSquare'
    | 'CalendarCheck'
    | 'Briefcase'
    | 'BarChart3'
    | 'Cpu';
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  region: string;
  industry: string;
  impactMetric: string;
  summary: string;
  outcomes: string[];
  stack: string[];
}

export const HERO_METRICS = [
  { label: 'Delivery Coverage', value: 'India & Global' },
  { label: 'Platform Uptime SLA', value: '99.9%' },
  { label: 'Faster Launch Cycle', value: '3x Speed' },
  { label: 'Client Retention', value: '96%' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'enterprise-erp',
    title: 'Enterprise ERP & Operations Suite',
    shortTitle: 'Enterprise ERP',
    category: 'Business Suites',
    tagline: 'Unified accounting, inventory, GST billing, and supply chain control.',
    description:
      'Tailored enterprise resource planning built for Indian MSMEs and international multi-entity businesses. Automate finance, procurement, warehousing, and manufacturing in one centralized command center.',
    features: [
      'GST-compliant invoicing, e-Way bills & multi-currency accounting',
      'Real-time inventory, batch tracking & multi-warehouse sync',
      'Automated purchase orders, vendor portals & approval workflows',
      'Role-based access control and audit-ready financial reports',
    ],
    deliverables: ['Custom Branded Web Portal', 'Role Permissions & Workflows', 'Data Migration & Training'],
    timeline: '3–6 Weeks',
    idealFor: 'Manufacturers, Distributors, Multi-branch Enterprises',
    iconName: 'Building2',
  },
  {
    id: 'smart-crm',
    title: 'Smart CRM & Sales Pipeline',
    shortTitle: 'Smart CRM',
    category: 'Customer & Commerce',
    tagline: 'Close deals faster with visual pipelines, lead scoring, and automated follow-ups.',
    description:
      'A high-velocity customer relationship platform customized to your sales process. Capture leads from web forms, WhatsApp, and email, track every deal stage, and forecast revenue accurately.',
    features: [
      'Kanban deal pipelines with custom stages and automated triggers',
      'WhatsApp, email & calendar two-way synchronization',
      'Lead assignment rules for regional and global sales teams',
      'Custom dashboards for conversion rates and rep performance',
    ],
    deliverables: ['Branded CRM Workspace', 'API & Lead-Form Integrations', 'Sales Team Onboarding'],
    timeline: '2–3 Weeks',
    idealFor: 'B2B Agencies, Real Estate, SaaS & Service Companies',
    iconName: 'Users',
  },
  {
    id: 'ecommerce-d2c',
    title: 'Headless E-Commerce & D2C Storefronts',
    shortTitle: 'D2C E-Commerce',
    category: 'Customer & Commerce',
    tagline: 'Blazing-fast storefronts with UPI, Razorpay, Stripe, and global shipping.',
    description:
      'Conversion-engineered online stores built for ambitious Indian D2C brands and international retailers. Enjoy full design freedom, instant checkout, and seamless backend order management.',
    features: [
      'UPI, Razorpay, Cashfree & international Stripe/PayPal checkout',
      'Multi-currency pricing, GST tax rules & automated shipping labels',
      'SEO-optimized storefront with sub-second page loads',
      'Coupon engine, loyalty tiers & abandoned cart recovery',
    ],
    deliverables: ['Custom Storefront UI', 'Admin & Order Hub', 'Payment & Logistics Setup'],
    timeline: '3–5 Weeks',
    idealFor: 'D2C Brands, Wholesale Portals, Niche Marketplaces',
    iconName: 'ShoppingBag',
  },
  {
    id: 'lms-edtech',
    title: 'Learning & Coaching Platforms (LMS)',
    shortTitle: 'EdTech & LMS',
    category: 'Industry Platforms',
    tagline: 'Interactive courses, live batches, assessments, and branded student portals.',
    description:
      'Launch your own academy, corporate training portal, or test-prep platform under your brand. Supports recorded video DRM, live class scheduling, quizzes, and automated certifications.',
    features: [
      'Structured course builder with video, PDFs & interactive quizzes',
      'Live batch scheduling, attendance & assignment grading',
      'Automated fee collection, subscriptions & verifiable certificates',
      'Mobile-responsive student, instructor & parent dashboards',
    ],
    deliverables: ['White-Labeled Academy Portal', 'Payment & Certificate Engine', 'Admin Analytics'],
    timeline: '2–4 Weeks',
    idealFor: 'Coaching Institutes, EdTech Startups, Corporate L&D',
    iconName: 'GraduationCap',
  },
  {
    id: 'healthcare-hms',
    title: 'Healthcare & Clinic Management (HMS)',
    shortTitle: 'Healthcare HMS',
    category: 'Industry Platforms',
    tagline: 'End-to-end OPD/IPD, EMR, lab, pharmacy, and patient booking workflows.',
    description:
      'Modernize hospitals, diagnostic centers, and multi-specialty clinics with a unified digital backbone. Streamline patient registration, electronic medical records, prescriptions, and billing.',
    features: [
      'OPD/IPD scheduling, queue management & doctor portals',
      'Digital EMR, e-prescriptions & diagnostic lab report delivery',
      'Pharmacy stock control & insurance/TPA billing workflows',
      'Automated WhatsApp/SMS appointment reminders for patients',
    ],
    deliverables: ['Hospital/Clinic Web Suite', 'Patient Portal', 'Staff Training & Deployment'],
    timeline: '4–7 Weeks',
    idealFor: 'Clinics, Diagnostic Labs, Multi-Specialty Hospitals',
    iconName: 'HeartPulse',
  },
  {
    id: 'omnichannel-helpdesk',
    title: 'Omnichannel Helpdesk & Support Desk',
    shortTitle: 'Support Helpdesk',
    category: 'Customer & Commerce',
    tagline: 'Unify WhatsApp, email, web chat, and SLA ticketing in one shared inbox.',
    description:
      'Deliver responsive customer support across India and international timezones. Route tickets automatically, track SLAs, publish self-service knowledge bases, and empower agents with AI drafts.',
    features: [
      'Unified inbox for WhatsApp Business, Email, Live Chat & Social',
      'Smart ticket routing, SLA timers & escalation rules',
      'Branded help center & knowledge base for self-service',
      'CSAT surveys and resolution-time analytics',
    ],
    deliverables: ['Branded Support Portal', 'Channel Integrations', 'Knowledge Base Setup'],
    timeline: '1–3 Weeks',
    idealFor: 'SaaS Teams, E-Commerce Brands, IT Support Desks',
    iconName: 'MessageSquare',
  },
  {
    id: 'booking-scheduling',
    title: 'Smart Booking & Appointment Infrastructure',
    shortTitle: 'Booking Engine',
    category: 'Customer & Commerce',
    tagline: 'Timezone-aware scheduling, resource routing, and instant paid bookings.',
    description:
      'Eliminate back-and-forth scheduling for consultations, clinics, salons, and global teams. Accept online payments at booking time and sync seamlessly with Google and Outlook calendars.',
    features: [
      'Automatic timezone detection for India & international clients',
      'Round-robin team routing & buffer-time management',
      'Pre-paid consultations via Razorpay or Stripe',
      'Custom embeddable booking widgets for your website',
    ],
    deliverables: ['Custom Booking Portal', 'Calendar & Payment Sync', 'Automated Reminders'],
    timeline: '1–2 Weeks',
    idealFor: 'Consultants, Clinics, Legal/CA Firms, Global Agencies',
    iconName: 'CalendarCheck',
  },
  {
    id: 'hrms-payroll',
    title: 'HRMS, Payroll & Attendance Suite',
    shortTitle: 'HRMS & Payroll',
    category: 'Business Suites',
    tagline: 'Automated payroll, PF/ESI/TDS compliance, leave tracking, and onboarding.',
    description:
      'Built for growing Indian teams and distributed remote workforces. Automate monthly salary runs, statutory deductions, expense claims, and employee self-service from day one.',
    features: [
      'Indian statutory compliance (PF, ESI, PT, TDS & Form 16)',
      'Geo-fenced mobile check-in, shift rosters & leave approvals',
      'Automated payslip generation & reimbursement workflows',
      'Employee onboarding checklists & performance appraisals',
    ],
    deliverables: ['HR & Employee Self-Service Portal', 'Payroll Configuration', 'Biometric/API Sync'],
    timeline: '2–4 Weeks',
    idealFor: 'Growing Startups, IT Services, Retail & Field Teams',
    iconName: 'Briefcase',
  },
  {
    id: 'bi-analytics',
    title: 'Business Intelligence & Executive Dashboards',
    shortTitle: 'BI & Analytics',
    category: 'AI & Custom Dev',
    tagline: 'Turn scattered spreadsheets and databases into live decision dashboards.',
    description:
      'Consolidate data from your ERP, CRM, payment gateways, and ad platforms into clean, interactive dashboards. Schedule automated executive reports straight to Slack, email, or WhatsApp.',
    features: [
      'Connect SQL databases, Google Sheets, and SaaS APIs',
      'Interactive drill-down charts with role-based data access',
      'Automated daily/weekly KPI digests for leadership',
      'Embedded client-facing analytics portals',
    ],
    deliverables: ['Data Warehouse Connectors', 'Custom KPI Dashboards', 'Scheduled Alerting'],
    timeline: '2–3 Weeks',
    idealFor: 'Founders, Finance Teams, Logistics & Ops Leaders',
    iconName: 'BarChart3',
  },
  {
    id: 'custom-ai-engineering',
    title: 'Custom Web, Mobile & AI Automation',
    shortTitle: 'Custom & AI Dev',
    category: 'AI & Custom Dev',
    tagline: 'Bespoke applications, AI agents, and workflow automation engineered to scale.',
    description:
      'When off-the-shelf tools cannot match your competitive edge, our engineers architect custom web platforms, mobile apps, and intelligent AI workflows tailored to your exact business logic.',
    features: [
      'Full-stack React, Next.js, Node.js, Python & cloud-native APIs',
      'AI document processing, RAG knowledge assistants & support bots',
      'Cross-platform iOS & Android apps with offline-first support',
      'Zero vendor lock-in with complete source code ownership',
    ],
    deliverables: ['Architecture Blueprint', 'Production Web/Mobile App', 'CI/CD & Cloud Deployment'],
    timeline: '4–10 Weeks',
    idealFor: 'Funded Startups, Enterprise Innovation, Global Founders',
    iconName: 'Cpu',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'medgrid-bengaluru',
    title: 'Multi-Branch Diagnostic & Clinic Network',
    client: 'ArogyaCare Diagnostics',
    region: 'Bengaluru, India',
    industry: 'Healthcare',
    impactMetric: '62% faster patient check-in',
    summary:
      'Unified 8 diagnostic centers onto a single cloud HMS with automated WhatsApp lab report delivery, doctor scheduling, and GST-compliant billing.',
    outcomes: [
      'Reduced front-desk wait times from 18 mins to under 7 mins',
      'Automated 12,000+ monthly lab report notifications',
      'Real-time revenue & inventory visibility across all 8 branches',
    ],
    stack: ['HMS Suite', 'WhatsApp API', 'BI Dashboards'],
  },
  {
    id: 'veda-d2c-global',
    title: 'Omnichannel D2C Storefront & Export Portal',
    client: 'Prana Botanicals',
    region: 'Mumbai & UK/US',
    industry: 'E-Commerce',
    impactMetric: '2.4x checkout conversion',
    summary:
      'Engineered a headless storefront supporting instant UPI in India alongside Stripe multi-currency checkout for UK and US shoppers.',
    outcomes: [
      'Sub-second mobile page loads driving 2.4x higher conversion',
      'Unified inventory sync between Mumbai warehouse and 3PL partners',
      'Automated GST & international customs invoicing',
    ],
    stack: ['Headless Commerce', 'Razorpay + Stripe', 'ERP Sync'],
  },
  {
    id: 'vidya-edtech-delhi',
    title: 'White-Label Coaching & Test-Prep Academy',
    client: 'Sankalp Academy',
    region: 'Delhi NCR, India',
    industry: 'EdTech',
    impactMetric: '15,000+ active learners',
    summary:
      'Built a branded learning portal with live batch scheduling, mock test analytics, automated fee reminders, and verifiable certificates.',
    outcomes: [
      'Onboarded 15,000+ students across 40+ active cohorts',
      'Cut manual fee reconciliation effort by 80%',
      '99.95% uptime during peak national mock exam windows',
    ],
    stack: ['LMS Platform', 'Live Video Integration', 'Automated Billing'],
  },
  {
    id: 'finbridge-uk-crm',
    title: 'Global Advisory CRM & Client Booking Hub',
    client: 'FinBridge Partners',
    region: 'London, UK & Remote',
    industry: 'Financial Services',
    impactMetric: '40% more qualified calls',
    summary:
      'Deployed a custom CRM paired with timezone-aware paid booking flows and automated compliance document collection for international clients.',
    outcomes: [
      'Eliminated manual calendar coordination across 4 timezones',
      'Automated lead scoring and Slack/email deal alerts',
      'Centralized client communication history with full audit logs',
    ],
    stack: ['Smart CRM', 'Booking Engine', 'Workflow Automation'],
  },
  {
    id: 'apex-manufacturing-pune',
    title: 'End-to-End Manufacturing ERP & Shop-Floor BI',
    client: 'Apex Precision Components',
    region: 'Pune, India',
    industry: 'Manufacturing',
    impactMetric: '31% lower stockouts',
    summary:
      'Replaced disconnected spreadsheets with a unified ERP covering bill of materials, vendor procurement, quality checks, and live executive KPIs.',
    outcomes: [
      'Real-time raw material & WIP tracking across 3 plants',
      'Automated e-Way bill and GST return preparation',
      'Daily plant efficiency reports delivered to leadership',
    ],
    stack: ['Enterprise ERP', 'BI Dashboards', 'Custom APIs'],
  },
  {
    id: 'nova-saas-support',
    title: 'AI-Assisted Omnichannel Support & Knowledge Hub',
    client: 'CloudPulse SaaS',
    region: 'Singapore & US',
    industry: 'B2B SaaS',
    impactMetric: '54% faster first response',
    summary:
      'Consolidated email, live chat, and WhatsApp support into a single SLA-driven helpdesk with AI-assisted reply drafts and self-serve docs.',
    outcomes: [
      'Cut median first-response time from 45 mins to 20 mins',
      'Deflected 32% of Tier-1 tickets via searchable knowledge base',
      'Achieved 97% CSAT across global enterprise accounts',
    ],
    stack: ['Omnichannel Helpdesk', 'AI Copilot', 'Knowledge Base'],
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
  },
  {
    num: '02',
    name: 'D2C Retail & E-Commerce',
    desc: 'Sub-second headless storefronts with UPI, Razorpay, Stripe, and multi-warehouse sync.',
    span: 'wide',
  },
  {
    num: '03',
    name: 'EdTech & Coaching',
    desc: 'White-labeled academies with live batches, mock exams, and verifiable certificates.',
    span: 'narrow',
  },
  {
    num: '04',
    name: 'Manufacturing & Supply',
    desc: 'GST-ready ERP covering BOM, procurement, batch inventory, and shop-floor BI.',
    span: 'narrow',
  },
  {
    num: '05',
    name: 'B2B SaaS & Agencies',
    desc: 'Visual CRM pipelines, omnichannel helpdesks, and timezone-aware paid booking.',
    span: 'narrow',
  },
  {
    num: '06',
    name: 'Finance & Advisory',
    desc: 'Automated client onboarding, compliance workflows, and executive KPI reporting.',
    span: 'wide',
  },
  {
    num: '07',
    name: 'Custom & Emerging Tech',
    desc: 'Bespoke web, mobile apps, and AI document/support automation built for your niche.',
    span: 'wide',
  },
];

export const WHY_CHOOSE_US = [
  {
    num: '01',
    title: 'India-First & Global Ready',
    description:
      'Seamless support for GST, UPI, and IST alongside international Stripe billing, GDPR-aware architecture, and US/EU timezone overlap.',
    span: 'wide',
  },
  {
    num: '02',
    title: '3x Faster Deployment',
    description:
      'Proven enterprise foundations customized around your brand so you launch in weeks instead of waiting six months.',
    span: 'wide',
  },
  {
    num: '03',
    title: 'Full Source Ownership',
    description:
      'Your domain, your cloud infrastructure, and zero per-seat vendor lock-in.',
    span: 'narrow',
  },
  {
    num: '04',
    title: 'Outcome-Focused Engineering',
    description:
      'Every module is tied to measurable KPIs: faster checkouts, lower stockouts, and higher conversion.',
    span: 'narrow',
  },
  {
    num: '05',
    title: 'Security & Compliance First',
    description:
      'Role-based access control, encrypted pipelines, and automated backups from day one.',
    span: 'narrow',
  },
];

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

