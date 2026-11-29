import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Database,
  FileText,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Webhook,
  Zap,
} from 'lucide-react';
import './AIStudio.css';
import './DivisionPages.css';

const SAAS_KPIS = [
  { value: '4–6 Wks', label: 'SaaS MVP Launchpad' },
  { value: '< 100ms', label: 'Redis-Cached APIs' },
  { value: '100%', label: 'Day-1 Client Git IP' },
];

const SAAS_BLUEPRINTS = [
  {
    id: 'saas-mvp',
    label: 'Enterprise SaaS MVPs',
    badge: 'Multi-Tenant Core Architecture',
    title: 'Production SaaS Platforms with RBAC, SSO & Usage Metering',
    description:
      'Skip brittle no-code prototypes. We ship multi-tenant Next.js + Go/Python platforms with SAML/OIDC SSO, tenant isolation, and Stripe/Razorpay billing out of the box.',
    deliverables: [
      'PostgreSQL row-level security & tenant-isolated schemas',
      'SAML 2.0 / OIDC enterprise SSO & granular RBAC permissions',
      'Automated Playwright E2E + CI/CD preview environments',
      'Clean modular TypeScript & Go/Python codebases',
    ],
    metrics: ['Next.js 15', 'Go / FastAPI', 'Multi-Tenant'],
    pipelineTitle: 'tenant-auth-middleware.go',
    steps: [
      { name: 'OIDC / SAML Token Verification', tag: '12ms' },
      { name: 'Tenant RLS Context Injection', tag: 'Isolated' },
      { name: 'Idempotent Ledger / API Mutation', tag: 'ACID' },
      { name: 'OpenTelemetry Trace & Webhook Emit', tag: '200 OK' },
    ],
    icon: Layers,
  },
  {
    id: 'mobile',
    label: 'Cross-Platform Mobile',
    badge: 'Flutter & React Native',
    title: '60fps iOS & Android Apps Synced with Real-Time Backends',
    description:
      'Field-ops, FinTech, and consumer D2C mobile applications engineered with offline-first local sync, biometric auth, and sub-second push notifications.',
    deliverables: [
      'Single-codebase Flutter / React Native with native platform channels',
      'Offline-first SQLite queue with conflict-free background sync',
      'Biometric (FaceID / Passkey) & certificate-pinned API clients',
      'Automated Fastlane App Store & Play Store release pipelines',
    ],
    metrics: ['Flutter', 'Offline-First', '60fps UI'],
    pipelineTitle: 'mobile-sync-engine.dart',
    steps: [
      { name: 'Biometric Keychain Unlock', tag: 'Local Auth' },
      { name: 'Offline Mutation Queue Commit', tag: 'SQLite' },
      { name: 'Delta Sync Over gRPC / REST', tag: 'Pinned TLS' },
      { name: 'Push & Deep-Link State Hydration', tag: 'Synced' },
    ],
    icon: Smartphone,
  },
  {
    id: 'modernization',
    label: 'Legacy Modernization',
    badge: 'Strangler-Fig Migration',
    title: 'Decompose Slow Monoliths Without Halting Product Releases',
    description:
      'Incrementally extract bottleneck modules into high-concurrency Go or Python microservices while keeping your existing production traffic online.',
    deliverables: [
      'Strangler-fig API gateway routing with zero-downtime cutovers',
      'Read-replica caching & event-driven Redis/Kafka queues',
      'Automated contract testing between legacy and new services',
      'Observability dashboards (Prometheus, Grafana, OpenTelemetry)',
    ],
    metrics: ['Zero Downtime', '-81% Latency', 'Event-Driven'],
    pipelineTitle: 'strangler-router.yaml',
    steps: [
      { name: 'Traffic Shadowing & Parity Diff', tag: '0% Risk' },
      { name: 'Read-Path Cutover to Go Service', tag: '45ms p95' },
      { name: 'Dual-Write Event Reconciliation', tag: 'Verified' },
      { name: 'Legacy Endpoint Decommission', tag: 'Completed' },
    ],
    icon: Cpu,
  },
];

const BENTO_CAPABILITIES = [
  {
    id: 'custom-saas',
    layoutClass: 'bento-wide',
    tag: '01 / SAAS & WEB',
    icon: Layers,
    title: 'Custom SaaS & Web Platforms',
    description:
      'Multi-tenant architecture, role-based permissions, subscription billing (Stripe/Razorpay), admin analytics dashboards, and high-speed Next.js/React frontends.',
    pills: ['Multi-Tenant RLS', 'RBAC & SSO', 'Stripe / Razorpay', 'Next.js / React'],
    hasMiniDiagram: true,
  },
  {
    id: 'ai-agents',
    layoutClass: 'bento-compact',
    tag: '02 / AGENTIC AI',
    icon: Bot,
    title: 'Autonomous AI Agents & RAG Systems',
    description:
      'Custom enterprise knowledge bots (trained on PDFs, SQL, Notion, CRMs), multi-step tool-calling agents, WhatsApp/voice AI workflows, and private LLM deployments.',
    pills: ['PDF / SQL / Notion RAG', 'Tool-Calling Agents', 'WhatsApp & Voice AI', 'Private LLMs'],
    hasMiniDiagram: false,
  },
  {
    id: 'mobile-apps',
    layoutClass: 'bento-compact',
    tag: '03 / MOBILE',
    icon: Smartphone,
    title: 'Cross-Platform Mobile Apps',
    description:
      'Native-feel iOS and Android applications built with Flutter or React Native, offline-first sync, push notifications, and App Store/Play Store launch management.',
    pills: ['Flutter / React Native', 'Offline-First Sync', 'Push Notifications', 'Store Launch'],
    hasMiniDiagram: false,
  },
  {
    id: 'enterprise-apis',
    layoutClass: 'bento-wide',
    tag: '04 / APIS & MODERNIZATION',
    icon: Cpu,
    title: 'Enterprise APIs & Legacy Modernization',
    description:
      'High-throughput Golang/Python microservices, third-party ERP/CRM integrations, database optimization, and monolithic-to-cloud refactoring.',
    pills: ['Golang / Python', 'ERP / CRM Integrations', 'DB Optimization', 'Cloud Refactoring'],
    hasMiniDiagram: true,
  },
];

interface RagDataset {
  id: string;
  name: string;
  meta: string;
  quickQueries: string[];
  defaultAnswer: string;
  citations: string[];
  latency: string;
}

const PRESET_RAG_DATASETS: RagDataset[] = [
  {
    id: 'policy-pdf',
    name: 'Enterprise Security & Expense Policy.pdf',
    meta: '42 pages • 184 vector chunks • pgvector',
    quickQueries: [
      'What is the cloud procurement approval threshold?',
      'How long are production audit logs retained?',
    ],
    defaultAnswer:
      'Cloud infrastructure spend above $2,500/month requires VP Engineering + FinOps sign-off via the automated procurement workflow. All production access and billing audit logs are retained immutably for 365 days in encrypted object storage.',
    citations: ['Policy.pdf §4.2 (p.14)', 'Audit-Control-Spec §9.1 (p.29)'],
    latency: '142ms retrieval • Guardrail: Grounded (0% hallucination)',
  },
  {
    id: 'invoice-batch',
    name: 'Q4 Vendor Invoices & PO Ledger.pdf',
    meta: '128 invoices • SQL + Qdrant hybrid index',
    quickQueries: [
      'Flag any vendor invoices exceeding PO tolerance',
      'Summarize AWS & Stripe processing fees for Q4',
    ],
    defaultAnswer:
      'Detected 2 invoices exceeding the 5% PO variance threshold: INV-8841 (Logistics API, +8.4% overage) and INV-8902 (GPU Cluster Burst, +11.2%). Total Q4 cloud & payment gateway fees reconciled at $18,420 across 128 verified records.',
    citations: ['INV-8841 Line 4', 'INV-8902 Line 2', 'PO-Ledger-Q4.sql'],
    latency: '168ms hybrid search • Guardrail: Schema-Verified',
  },
  {
    id: 'saas-msa',
    name: 'Enterprise SaaS MSA & SLA Schedule.pdf',
    meta: '28 pages • Clause-level RBAC metadata',
    quickQueries: [
      'What is the committed p95 API uptime SLA?',
      'Verify Day-1 IP ownership & repo handover terms',
    ],
    defaultAnswer:
      'Section 6.1 commits to 99.95% monthly API availability with automated 10% service credits below threshold. Schedule B guarantees 100% Day-1 intellectual property ownership with commits pushed directly to the client GitHub/GitLab organization.',
    citations: ['MSA-SLA §6.1 (p.11)', 'Schedule-B IP §2.4 (p.22)'],
    latency: '129ms retrieval • Guardrail: Grounded (Citation Locked)',
  },
];

const BOILERPLATE_ORGS = [
  { id: 'org_acme_01', name: 'Acme FinTech Corp', plan: 'Enterprise Annual', schema: 'tenant_acme_fintech' },
  { id: 'org_vanguard_02', name: 'Vanguard Logistics', plan: 'Growth Metered', schema: 'tenant_vanguard_ops' },
  { id: 'org_nebula_03', name: 'Nebula Health AI', plan: 'SOC2 Dedicated', schema: 'tenant_nebula_med' },
];

type RbacRole = 'Owner' | 'Admin' | 'Developer' | 'Viewer';

const RBAC_PERMISSIONS: Record<RbacRole, { scope: string; allowed: boolean }[]> = {
  Owner: [
    { scope: 'billing:subscriptions:write', allowed: true },
    { scope: 'api_keys:rotate_live', allowed: true },
    { scope: 'users:invite_sso_role', allowed: true },
    { scope: 'audit_logs:export', allowed: true },
  ],
  Admin: [
    { scope: 'billing:subscriptions:write', allowed: true },
    { scope: 'api_keys:rotate_live', allowed: true },
    { scope: 'users:invite_sso_role', allowed: true },
    { scope: 'audit_logs:export', allowed: false },
  ],
  Developer: [
    { scope: 'billing:subscriptions:write', allowed: false },
    { scope: 'api_keys:rotate_live', allowed: true },
    { scope: 'users:invite_sso_role', allowed: false },
    { scope: 'audit_logs:export', allowed: true },
  ],
  Viewer: [
    { scope: 'billing:subscriptions:write', allowed: false },
    { scope: 'api_keys:rotate_live', allowed: false },
    { scope: 'users:invite_sso_role', allowed: false },
    { scope: 'audit_logs:export', allowed: true },
  ],
};

const INITIAL_WEBHOOKS = [
  { id: 'evt_1Q9xA2', event: 'invoice.paid', status: '200 OK', detail: '$2,400.00 • Enterprise Plan' },
  { id: 'evt_1Q9x9B', event: 'customer.subscription.updated', status: '200 OK', detail: 'Seats: 25 → 40' },
  { id: 'evt_1Q9x7F', event: 'checkout.session.completed', status: '200 OK', detail: 'org_acme_01 verified' },
];

const ZERO_TO_SCALE_LAYERS = [
  {
    id: 'client',
    layer: 'LAYER 01 • CLIENT LAYER',
    title: 'Client Layer',
    shortLabel: 'Next.js + Flutter + Public APIs',
    y: 28,
    summary:
      'High-speed Next.js Web App, 60fps Flutter Mobile App, and versioned Public REST/GraphQL APIs engineered for sub-second interaction and SEO-ready rendering.',
    components: [
      'Next.js Web App (SSR/ISR + Edge-cached React UI)',
      'Flutter Mobile App (iOS & Android with offline-first sync)',
      'Public REST / GraphQL APIs with OpenAPI & SDK generation',
    ],
    tech: ['Next.js', 'React', 'Flutter', 'REST / GraphQL'],
    guarantee: 'Sub-100ms edge TTFB with unified TypeScript & OpenAPI contracts',
  },
  {
    id: 'app-ai',
    layer: 'LAYER 02 • APPLICATION & AI LAYER',
    title: 'Application & AI Layer',
    shortLabel: 'Go/Python + Redis + Vector DB + LLM',
    y: 136,
    summary:
      'High-concurrency Golang/Python API Gateway backed by Redis caching, pgvector/Qdrant hybrid retrieval, and deterministic LLM orchestration with strict guardrail validation.',
    components: [
      'Golang (Gin/GORM) & Python (FastAPI) API Gateway',
      'Redis sub-100ms response caching & rate-limiting',
      'Vector DB (pgvector / Qdrant) + LangGraph LLM orchestration',
      'Schema & citation guardrail validation before response stream',
    ],
    tech: ['Golang', 'FastAPI', 'Redis', 'pgvector / Qdrant', 'LangGraph'],
    guarantee: 'Zero ungrounded LLM outputs + horizontal auto-scaling under burst load',
  },
  {
    id: 'core-saas',
    layer: 'LAYER 03 • CORE SAAS MODULES',
    title: 'Core SaaS Modules (Pre-Built Accelerators)',
    shortLabel: 'Auth/SSO + Multi-Tenant DB + Billing',
    y: 244,
    summary:
      'Battle-tested SaaS infrastructure modules pre-wired from day one—so engineering hours go straight into your proprietary product features.',
    components: [
      'Auth / SSO (OAuth 2.0, OIDC, SAML 2.0) & granular RBAC',
      'Multi-Tenant PostgreSQL isolation with Row-Level Security (RLS)',
      'Stripe & Razorpay metered/subscription billing + webhook reconciliation',
      'Automated immutable audit logs & compliance event streaming',
    ],
    tech: ['OAuth / SAML', 'PostgreSQL RLS', 'Stripe / Razorpay', 'Audit Logs'],
    guarantee: 'Eliminates 4–6 weeks of boilerplate setup without sacrificing security',
  },
];

const BUILD_PACKAGES = [
  {
    id: 'rag-pilot',
    badge: 'TRACK 01',
    duration: '2–3 Weeks',
    title: 'AI Agent / RAG Pilot',
    description:
      'Validate an enterprise AI workflow in production with grounded retrieval, strict guardrails, and live user channels.',
    deliverables: [
      'Custom knowledge base ingestion (PDFs, SQL, Notion, CRMs)',
      'Hybrid vector search pipeline (pgvector / Qdrant)',
      'Hallucination & schema guardrails with source citations',
      'Web, Slack, or WhatsApp widget deployment',
    ],
    ctaLabel: 'Scope AI Pilot',
    featured: false,
  },
  {
    id: 'saas-launchpad',
    badge: 'TRACK 02 • MOST POPULAR',
    duration: '4–6 Weeks',
    title: 'SaaS MVP Launchpad',
    description:
      'Go from product spec or Figma to a multi-tenant, revenue-ready SaaS platform deployed in your cloud.',
    deliverables: [
      'Complete UI/UX + responsive Next.js / React frontend',
      'Multi-tenant Go/Python backend & PostgreSQL RLS',
      'Auth/SSO, RBAC, and Stripe/Razorpay subscription billing',
      'Core workflow features & production cloud deployment',
    ],
    ctaLabel: 'Launch SaaS MVP',
    featured: true,
  },
  {
    id: 'product-pod',
    badge: 'TRACK 03',
    duration: 'Monthly Retainer',
    title: 'Dedicated Product Pod',
    description:
      'A senior cross-functional squad embedded directly into your engineering workflow for continuous feature velocity.',
    deliverables: [
      'Full-Stack + AI Engineer + UI/UX + QA pod',
      'Embedded into your Slack, Linear, and GitHub/GitLab',
      'Weekly Friday sprint demos on live staging builds',
      'Continuous CI/CD, observability & performance tuning',
    ],
    ctaLabel: 'Book Product Pod',
    featured: false,
  },
];

const PREBUILT_ACCELERATORS = [
  {
    title: 'Authentication & SSO',
    detail: 'OAuth 2.0, Magic Links, OIDC & SAML 2.0 enterprise SSO ready on day one.',
  },
  {
    title: 'Multi-Tenant Database Isolation',
    detail: 'PostgreSQL Row-Level Security (RLS) & tenant-scoped query middleware.',
  },
  {
    title: 'Subscription & Usage Billing',
    detail: 'Stripe & Razorpay plans, metered seats, invoices, and idempotent webhooks.',
  },
  {
    title: 'Role-Based Access Control (RBAC)',
    detail: 'Granular Owner, Admin, Member & custom permission policies enforced at API edge.',
  },
  {
    title: 'Automated Email / Webhook Pipelines',
    detail: 'Transactional emails, signed outbound webhooks, retries & dead-letter queues.',
  },
];

const TECH_ECOSYSTEM_ROWS = [
  {
    category: 'Frontend & Mobile',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Flutter', 'React Native'],
  },
  {
    category: 'Backend & Databases',
    items: ['Golang (Gin/GORM)', 'Python (FastAPI)', 'Node.js', 'PostgreSQL', 'Redis', 'MongoDB'],
  },
  {
    category: 'AI & Orchestration',
    items: ['OpenAI / Anthropic / Llama', 'LangGraph', 'pgvector', 'Qdrant', 'Whisper / Voice pipelines'],
  },
  {
    category: 'Payments & Integrations',
    items: ['Stripe', 'Razorpay', 'Twilio', 'WhatsApp Business API', 'HubSpot', 'Salesforce'],
  },
];

const SAAS_CASE_STUDIES = [
  {
    id: 'fintech-analytics',
    badge: 'FINTECH / ANALYTICS SAAS',
    title: 'Building a High-Frequency Market & Mutual Fund Analytics Platform',
    problem:
      'Legacy monolith suffered 1.8s+ query latency during market hours and lacked SEO-indexable fund pages for organic acquisition.',
    build:
      'Engineered a Golang + Redis read-through cache, automated daily NAV & market data ingestion pipelines, and SEO-ready Next.js dynamic rendering.',
    metrics: [
      { value: '< 100ms', label: 'Redis-Cached APIs' },
      { value: 'Daily Auto', label: 'Ingestion Pipelines' },
      { value: '3.4x', label: 'Organic SEO Traffic' },
    ],
  },
  {
    id: 'b2b-auction',
    badge: 'B2B MARKETPLACE',
    title: 'Launching a Multi-Category B2B E-Auction & Dynamic Pricing Engine',
    problem:
      'Enterprise buyers and suppliers needed concurrent live bidding without race conditions, plus manual KYC/document checks slowed onboarding.',
    build:
      'Built real-time WebSocket bidding state management with ACID locks, multi-step supplier onboarding workflows, and automated document verification.',
    metrics: [
      { value: 'Zero Race', label: 'Bidding State Sync' },
      { value: '-70%', label: 'Supplier Onboarding' },
      { value: 'Auto KYC', label: 'Doc Verification' },
    ],
  },
  {
    id: 'ai-support-ops',
    badge: 'AI AUTOMATION',
    title: 'Deploying an Autonomous Support & Operations Agent',
    problem:
      'Support and ops teams were overwhelmed by repetitive policy, order, and billing tickets requiring manual SQL and CRM lookups.',
    build:
      'Deployed a LangGraph + pgvector agent with CRM/SQL tool-calling, strict retrieval guardrails, and human-in-the-loop escalation.',
    metrics: [
      { value: '-65%', label: 'Ticket Resolution Time' },
      { value: '< 2%', label: 'Hallucination Rate' },
      { value: '100%', label: 'Cited Responses' },
    ],
  },
];

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function SoftwareSaaS() {
  const [activeTab, setActiveTab] = useState<string>(SAAS_BLUEPRINTS[0].id);

  // Section 3: Interactive Live Demos & Sandboxes
  const [demoTab, setDemoTab] = useState<'rag' | 'boilerplate'>('rag');
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>(PRESET_RAG_DATASETS[0].id);
  const [ragQuery, setRagQuery] = useState<string>(PRESET_RAG_DATASETS[0].quickQueries[0]);
  const [ragResponse, setRagResponse] = useState<{
    answer: string;
    citations: string[];
    latency: string;
  }>({
    answer: PRESET_RAG_DATASETS[0].defaultAnswer,
    citations: PRESET_RAG_DATASETS[0].citations,
    latency: PRESET_RAG_DATASETS[0].latency,
  });

  // Boilerplate Preview state
  const [selectedOrgId, setSelectedOrgId] = useState<string>(BOILERPLATE_ORGS[0].id);
  const [selectedRole, setSelectedRole] = useState<RbacRole>('Owner');
  const [webhookLogs, setWebhookLogs] = useState(INITIAL_WEBHOOKS);
  const [apiKey, setApiKey] = useState<string>('anr_live_9f82c1d4e7a0b341c882');
  const [copiedKey, setCopiedKey] = useState(false);

  // Section 4: Zero-to-Scale Architecture Inspector
  const [activeArchId, setActiveArchId] = useState<string>(ZERO_TO_SCALE_LAYERS[0].id);

  const currentBlueprint =
    SAAS_BLUEPRINTS.find((bp) => bp.id === activeTab) ?? SAAS_BLUEPRINTS[0];
  const BlueprintIcon = currentBlueprint.icon;

  const currentDataset =
    PRESET_RAG_DATASETS.find((d) => d.id === selectedDatasetId) ?? PRESET_RAG_DATASETS[0];
  const currentOrg =
    BOILERPLATE_ORGS.find((o) => o.id === selectedOrgId) ?? BOILERPLATE_ORGS[0];
  const activeArchLayer =
    ZERO_TO_SCALE_LAYERS.find((l) => l.id === activeArchId) ?? ZERO_TO_SCALE_LAYERS[0];

  const handleSelectDataset = (ds: RagDataset) => {
    setSelectedDatasetId(ds.id);
    setRagQuery(ds.quickQueries[0]);
    setRagResponse({
      answer: ds.defaultAnswer,
      citations: ds.citations,
      latency: ds.latency,
    });
  };

  const handleRunRagQuery = (customQ?: string) => {
    const q = (customQ ?? ragQuery).trim();
    if (!q) return;
    if (customQ) setRagQuery(customQ);

    setRagResponse({
      answer: `${currentDataset.defaultAnswer} (Query matched: "${q}")`,
      citations: currentDataset.citations,
      latency: currentDataset.latency,
    });
  };

  const handleSimulateWebhook = () => {
    const nextId = `evt_${Math.random().toString(36).slice(2, 8)}`;
    setWebhookLogs((prev) => [
      {
        id: nextId,
        event: 'invoice.payment_succeeded',
        status: '200 OK',
        detail: `${currentOrg.name} • Verified`,
      },
      ...prev.slice(0, 4),
    ]);
  };

  const handleRotateApiKey = () => {
    const token = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
    setApiKey(`anr_live_${token}`);
    setCopiedKey(false);
  };

  const handleCopyApiKey = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(apiKey).catch(() => {});
    }
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 1800);
  };

  return (
    <div className="ai-studio-page division-page">
      {/* 1. SPLIT HERO */}
      <section className="ai-split-hero">
        <div className="container ai-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="ai-hero-copy"
          >
            <div className="pill-eyebrow">
              <span className="eyebrow-dot" style={{ background: '#f43f5e' }} aria-hidden="true" />
              <span>ANORAYA SOFTWARE &amp; SAAS &bull; FULL-STACK PRODUCT ENGINEERING</span>
            </div>

            <h1 className="ai-hero-title">
              Custom Web, Mobile &amp;{' '}
              <span style={{ color: '#f43f5e' }}>Enterprise SaaS Platforms</span>
            </h1>

            <p className="ai-hero-subtitle">
              We architect and ship high-throughput SaaS platforms, autonomous AI agents, and
              cross-platform Flutter mobile apps on Next.js, React, Golang, and Python—built for
              scale from commit #1.
            </p>

            <div className="ai-hero-actions">
              <Link to="/contact?intent=strategy-call&division=software-saas" className="btn btn-primary">
                <span>Book a Technical Scoping Call</span>
                <ArrowRight size={17} />
              </Link>
              <a href="#live-sandboxes" className="btn btn-outline">
                <span>Try Live Sandboxes</span>
                <ChevronRight size={17} />
              </a>
            </div>

            <div className="ai-hero-kpis">
              {SAAS_KPIS.map((kpi) => (
                <div key={kpi.label} className="ai-kpi-item">
                  <span className="ai-kpi-val" style={{ color: '#f43f5e' }}>{kpi.value}</span>
                  <span className="ai-kpi-lbl">{kpi.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="ai-hero-visual"
          >
            <div className="ai-vector-frame">
              <div className="ai-float-badge top-left">
                <span className="ai-float-dot" style={{ background: '#f43f5e' }} aria-hidden="true" />
                <span>Multi-Tenant &amp; AI Ready</span>
              </div>

              <svg
                viewBox="0 0 420 350"
                className="ai-hero-svg"
                role="img"
                aria-label="Anoraya Software and SaaS layered architecture vector"
              >
                <defs>
                  <linearGradient id="saasGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e11d48" />
                    <stop offset="100%" stopColor="#fb7185" />
                  </linearGradient>
                </defs>

                <circle
                  cx="210"
                  cy="175"
                  r="122"
                  fill="none"
                  stroke="#f43f5e"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                  className="ai-svg-orbit"
                />

                <g className="ai-svg-pulse">
                  <rect x="85" y="75" width="250" height="54" rx="14" fill="#0b1120" stroke="#f43f5e" strokeWidth="1.5" />
                  <text x="210" y="107" textAnchor="middle" fill="#fda4af" fontSize="12" fontFamily="monospace" fontWeight="700">
                    NEXT.JS / FLUTTER CLIENTS
                  </text>
                </g>

                <line x1="210" y1="129" x2="210" y2="151" stroke="#f43f5e" strokeWidth="2" className="ai-svg-dash" />

                <rect x="85" y="151" width="250" height="54" rx="14" fill="url(#saasGrad)" />
                <text x="210" y="183" textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="monospace" fontWeight="700">
                  GO / FASTAPI GATEWAY &amp; AI
                </text>

                <line x1="210" y1="205" x2="210" y2="227" stroke="#fb7185" strokeWidth="2" className="ai-svg-dash" />

                <rect x="85" y="227" width="250" height="54" rx="14" fill="#0b1120" stroke="#fb7185" strokeOpacity="0.6" strokeWidth="1.5" />
                <text x="210" y="259" textAnchor="middle" fill="#fda4af" fontSize="12" fontFamily="monospace" fontWeight="700">
                  POSTGRES RLS + VECTOR + REDIS
                </text>
              </svg>

              <div className="ai-float-badge bottom-right">
                <span>Next.js &bull; Go &bull; Flutter</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE ENGINEERING CAPABILITIES (4-CARD BENTO GRID) */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f43f5e' }}>
              <Sparkles size={14} /> CORE ENGINEERING CAPABILITIES
            </span>
            <h2 className="section-title">Software, Mobile &amp; AI Services Built for Scale</h2>
            <p className="section-subtitle">
              Four focused engineering deliverables covering multi-tenant SaaS, autonomous AI
              agents, cross-platform mobile apps, and enterprise API modernization.
            </p>
          </div>

          <div className="saas-bento-grid">
            {BENTO_CAPABILITIES.map(({ id, layoutClass, tag, icon: Icon, title, description, pills, hasMiniDiagram }, idx) => (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`sol-card saas-bento-card ${layoutClass} div-spotlight-card accent-rose`}
                onMouseMove={handleSpotlightMove}
              >
                <div className="saas-bento-head">
                  <span className="saas-bento-icon-wrap">
                    <Icon size={21} />
                  </span>
                  <span className="saas-bento-tag">{tag}</span>
                </div>

                <div>
                  <h3>{title}</h3>
                  <p style={{ marginTop: '0.5rem' }}>{description}</p>
                </div>

                {hasMiniDiagram && (
                  <svg
                    viewBox="0 0 380 42"
                    style={{ width: '100%', height: '38px' }}
                    aria-hidden="true"
                  >
                    <rect x="2" y="6" width="96" height="28" rx="7" fill="#0b1120" stroke="#f43f5e" strokeOpacity="0.65" />
                    <text x="50" y="24" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                      {id === 'custom-saas' ? 'TENANT UI' : 'API GATEWAY'}
                    </text>
                    <line x1="98" y1="20" x2="140" y2="20" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 4" className="ai-svg-dash" />
                    <rect x="140" y="6" width="98" height="28" rx="7" fill="#e11d48" stroke="#f43f5e" />
                    <text x="189" y="24" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                      {id === 'custom-saas' ? 'RBAC + BILLING' : 'GO / PYTHON'}
                    </text>
                    <line x1="238" y1="20" x2="280" y2="20" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4 4" className="ai-svg-dash" />
                    <rect x="280" y="6" width="98" height="28" rx="7" fill="#0b1120" stroke="#f43f5e" strokeOpacity="0.65" />
                    <text x="329" y="24" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                      {id === 'custom-saas' ? 'POSTGRES RLS' : 'ERP / DB SYNC'}
                    </text>
                  </svg>
                )}

                <div className="saas-bento-pills">
                  {pills.map((pill) => (
                    <span key={pill} className="saas-rose-chip">
                      {pill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE LIVE DEMOS & SANDBOXES */}
      <section id="live-sandboxes" className="section">
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f43f5e' }}>
              <Zap size={14} /> INTERACTIVE LIVE DEMOS &amp; SANDBOXES
            </span>
            <h2 className="section-title">Test Our Engineering Before You Scope</h2>
            <p className="section-subtitle">
              Interact directly with our RAG &amp; workflow agent sandbox or preview our multi-tenant
              SaaS boilerplate infrastructure.
            </p>
          </div>

          <div className="sol-card saas-demo-shell">
            <div className="saas-demo-tabs" role="tablist" aria-label="Interactive Live Sandboxes">
              <button
                type="button"
                role="tab"
                aria-selected={demoTab === 'rag'}
                className={`saas-demo-tab${demoTab === 'rag' ? ' active' : ''}`}
                onClick={() => setDemoTab('rag')}
              >
                <Bot size={16} />
                <span>Tab 1 — Live Enterprise RAG &amp; Workflow Agent</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={demoTab === 'boilerplate'}
                className={`saas-demo-tab${demoTab === 'boilerplate' ? ' active' : ''}`}
                onClick={() => setDemoTab('boilerplate')}
              >
                <Building2 size={16} />
                <span>Tab 2 — Multi-Tenant SaaS Boilerplate Preview</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              {demoTab === 'rag' ? (
                <motion.div
                  key="rag-sandbox"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="sandbox-grid"
                >
                  <div>
                    <div className="sandbox-corpus-list">
                      {PRESET_RAG_DATASETS.map((ds) => {
                        const isSelected = ds.id === selectedDatasetId;
                        return (
                          <button
                            key={ds.id}
                            type="button"
                            onClick={() => handleSelectDataset(ds)}
                            className={`saas-rag-preset-btn${isSelected ? ' active' : ''}`}
                          >
                            <strong style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem' }}>
                              <FileText size={14} style={{ color: '#f43f5e' }} />
                              <span>{ds.name}</span>
                            </strong>
                            <small>{ds.meta}</small>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="sandbox-output">
                    <div className="sandbox-query-bar">
                      <input
                        type="text"
                        className="sandbox-input"
                        aria-label="Ask the RAG agent"
                        value={ragQuery}
                        onChange={(e) => setRagQuery(e.target.value)}
                        placeholder="Ask a question about the selected policy or invoice..."
                      />
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleRunRagQuery()}
                      >
                        <span>Run Query</span>
                      </button>
                    </div>

                    <div className="saas-quick-queries">
                      {currentDataset.quickQueries.map((q) => (
                        <button
                          key={q}
                          type="button"
                          className="saas-quick-query-btn"
                          onClick={() => handleRunRagQuery(q)}
                        >
                          {q}
                        </button>
                      ))}
                    </div>

                    <div className="sandbox-response" aria-live="polite">
                      {ragResponse.answer}
                    </div>

                    <div className="sandbox-citations">
                      {ragResponse.citations.map((cit) => (
                        <span key={cit} className="saas-rose-citation">
                          {cit}
                        </span>
                      ))}
                    </div>

                    <div className="sandbox-telemetry">{ragResponse.latency}</div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="boilerplate-sandbox"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="saas-boilerplate-grid"
                >
                  {/* Widget 1: Organization Switcher */}
                  <div className="saas-bp-widget">
                    <div className="saas-bp-widget-head">
                      <span className="saas-bp-widget-title">
                        <Building2 size={14} /> Organization Switcher
                      </span>
                      <span className="saas-rose-chip">{currentOrg.plan}</span>
                    </div>
                    <div className="saas-org-list">
                      {BOILERPLATE_ORGS.map((org) => (
                        <button
                          key={org.id}
                          type="button"
                          onClick={() => setSelectedOrgId(org.id)}
                          className={`saas-org-pill${org.id === selectedOrgId ? ' active' : ''}`}
                        >
                          {org.name}
                        </button>
                      ))}
                    </div>
                    <div className="saas-apikey-display">
                      <span>TENANT_ID: {currentOrg.id}</span>
                      <span>RLS: {currentOrg.schema}</span>
                    </div>
                  </div>

                  {/* Widget 2: RBAC Role Matrix */}
                  <div className="saas-bp-widget">
                    <div className="saas-bp-widget-head">
                      <span className="saas-bp-widget-title">
                        <Lock size={14} /> RBAC Roles &amp; Permissions
                      </span>
                    </div>
                    <div className="saas-org-list">
                      {(['Owner', 'Admin', 'Developer', 'Viewer'] as RbacRole[]).map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setSelectedRole(role)}
                          className={`saas-org-pill${role === selectedRole ? ' active' : ''}`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                    <div className="saas-rbac-table" aria-live="polite">
                      {RBAC_PERMISSIONS[selectedRole].map((perm) => (
                        <div key={perm.scope} className="saas-rbac-row">
                          <span>{perm.scope}</span>
                          <span
                            style={{
                              color: perm.allowed ? 'var(--badge-success-text)' : 'var(--rose-accent-text)',
                              fontWeight: 700,
                            }}
                          >
                            {perm.allowed ? 'ALLOW' : 'DENY'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Widget 3: Stripe Webhook Billing Logs */}
                  <div className="saas-bp-widget">
                    <div className="saas-bp-widget-head">
                      <span className="saas-bp-widget-title">
                        <Webhook size={14} /> Stripe Webhook Billing Logs
                      </span>
                      <button
                        type="button"
                        className="saas-quick-query-btn"
                        onClick={handleSimulateWebhook}
                      >
                        + Simulate Webhook
                      </button>
                    </div>
                    <div className="saas-webhook-log" aria-live="polite">
                      {webhookLogs.map((log) => (
                        <div key={log.id} className="saas-webhook-item">
                          <span>{log.event}</span>
                          <span style={{ color: '#34d399' }}>{log.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Widget 4: API Key Generator */}
                  <div className="saas-bp-widget">
                    <div className="saas-bp-widget-head">
                      <span className="saas-bp-widget-title">
                        <KeyRound size={14} /> Scoped API Key Generator
                      </span>
                      <button
                        type="button"
                        className="saas-quick-query-btn"
                        onClick={handleRotateApiKey}
                      >
                        <RefreshCw size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                        Rotate Key
                      </button>
                    </div>
                    <div className="saas-apikey-display">
                      <span>{apiKey}</span>
                      <button
                        type="button"
                        onClick={handleCopyApiKey}
                        className="saas-quick-query-btn"
                        aria-label="Copy API key"
                      >
                        {copiedKey ? <Check size={13} /> : <Copy size={13} />}
                      </button>
                    </div>
                    <small style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                      Scoped to <strong>{currentOrg.name}</strong> ({selectedRole} policy enforced at edge).
                    </small>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. "ZERO-TO-SCALE" SAAS & AI REFERENCE ARCHITECTURE */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="sol-card zt-arch-card">
            <div className="arch-header">
              <div>
                <span className="mono-badge" style={{ color: '#f43f5e' }}>
                  <Database size={14} /> &ldquo;ZERO-TO-SCALE&rdquo; REFERENCE ARCHITECTURE
                </span>
                <h3>SaaS &amp; AI System Diagram Built for Production Scale</h3>
                <p>
                  Click any layer in the system diagram to inspect how clients, AI orchestration, and
                  pre-built SaaS accelerators operate together.
                </p>
              </div>
            </div>

            <div className="zt-arch-layout">
              <div className="saas-svg-wrap">
                <svg
                  viewBox="0 0 520 330"
                  className="zt-svg"
                  role="region"
                  aria-label="Zero-to-Scale SaaS and AI Reference Architecture Diagram"
                >
                  <defs>
                    <linearGradient id="saasLayerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#881337" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#be123c" stopOpacity="0.82" />
                    </linearGradient>
                  </defs>

                  {[96, 204].map((lineY) => (
                    <g key={lineY}>
                      <line
                        x1="260"
                        y1={lineY}
                        x2="260"
                        y2={lineY + 34}
                        stroke="#f43f5e"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        className="ai-svg-dash"
                      />
                      <polygon
                        points={`255,${lineY + 28} 265,${lineY + 28} 260,${lineY + 36}`}
                        fill="#f43f5e"
                      />
                    </g>
                  ))}

                  {ZERO_TO_SCALE_LAYERS.map((node) => {
                    const isActive = node.id === activeArchLayer.id;
                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isActive}
                        aria-label={`Inspect ${node.title}`}
                        className="zt-node-btn"
                        onClick={() => setActiveArchId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveArchId(node.id);
                          }
                        }}
                      >
                        <rect
                          x="22"
                          y={node.y}
                          width="476"
                          height="66"
                          rx="13"
                          className="zt-node-box"
                          fill={isActive ? 'url(#saasLayerGrad)' : '#0f172a'}
                          stroke={isActive ? '#fb7185' : '#1e293b'}
                          strokeWidth={isActive ? '2' : '1.25'}
                        />
                        <text
                          x="42"
                          y={node.y + 24}
                          fill={isActive ? '#fecdd3' : '#f43f5e'}
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          {node.layer}
                        </text>
                        <text
                          x="42"
                          y={node.y + 46}
                          fill="#f8fafc"
                          fontSize="14"
                          fontFamily="system-ui, sans-serif"
                          fontWeight="700"
                        >
                          {node.title}
                        </text>
                        <text
                          x="478"
                          y={node.y + 37}
                          textAnchor="end"
                          fill={isActive ? '#ffe4e6' : '#94a3b8'}
                          fontSize="11"
                          fontFamily="monospace"
                        >
                          {node.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="zt-detail-panel" aria-live="polite">
                <div>
                  <span className="arch-detail-stage" style={{ color: '#f43f5e' }}>
                    {activeArchLayer.layer}
                  </span>
                  <h4 style={{ marginTop: '0.35rem' }}>{activeArchLayer.title}</h4>
                  <p style={{ marginTop: '0.5rem' }}>{activeArchLayer.summary}</p>
                </div>

                <ul className="sec-pillar-list">
                  {activeArchLayer.components.map((comp) => (
                    <li key={comp}>
                      <CheckCircle2 size={15} style={{ color: '#f43f5e' }} />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>

                <div className="arch-tech-pills">
                  {activeArchLayer.tech.map((t) => (
                    <span key={t} className="saas-rose-chip">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="saas-control-box">
                  <div className="zt-control-label" style={{ color: 'var(--rose-accent-text)' }}>
                    <ShieldCheck size={14} />
                    <span>SCALE &amp; RELIABILITY GUARANTEE</span>
                  </div>
                  <p style={{ fontSize: '0.86rem', margin: 0 }}>{activeArchLayer.guarantee}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ARCHITECTURE BLUEPRINTS WORKBENCH */}
      <section id="saas-workbench" className="section">
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f43f5e' }}>
              <Code2 size={14} /> ARCHITECTURE BLUEPRINTS
            </span>
            <h2 className="section-title">Full-Stack &amp; SaaS Delivery Patterns</h2>
          </div>

          <div className="ai-workbench-tabs" role="tablist" aria-label="SaaS Blueprints">
            {SAAS_BLUEPRINTS.map((bp) => (
              <button
                key={bp.id}
                type="button"
                role="tab"
                aria-selected={bp.id === activeTab}
                onClick={() => setActiveTab(bp.id)}
                className={`ai-tab-btn${bp.id === activeTab ? ' active' : ''}`}
              >
                <bp.icon size={16} />
                <span>{bp.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentBlueprint.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="ai-workbench-panel"
            >
              <div className="ai-workbench-info">
                <div>
                  <span
                    className="ai-workbench-badge"
                    style={{ background: 'rgba(244, 63, 94, 0.14)', color: '#f43f5e' }}
                  >
                    <BlueprintIcon size={14} />
                    <span>{currentBlueprint.badge}</span>
                  </span>
                  <h3 style={{ marginTop: '0.85rem' }}>{currentBlueprint.title}</h3>
                  <p className="ai-workbench-desc" style={{ marginTop: '0.75rem' }}>
                    {currentBlueprint.description}
                  </p>
                </div>

                <ul className="ai-deliverables-list">
                  {currentBlueprint.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={17} style={{ color: '#f43f5e' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="ai-workbench-meta-row">
                  {currentBlueprint.metrics.map((m) => (
                    <span key={m} className="ai-meta-chip">{m}</span>
                  ))}
                </div>
              </div>

              <div className="ai-pipeline-card" style={{ borderColor: 'rgba(244, 63, 94, 0.28)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#fda4af' }}>
                    {currentBlueprint.pipelineTitle}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#94a3b8' }}>
                    PRODUCTION
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {currentBlueprint.steps.map((st, idx) => (
                    <div
                      key={st.name}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.85rem 1rem',
                        borderRadius: '0.85rem',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(244, 63, 94, 0.25)',
                      }}
                    >
                      <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                        0{idx + 1}. {st.name}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#fda4af' }}>
                        {st.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. PRODUCTIZED BUILD PACKAGES & TIMELINES */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f43f5e' }}>
              PRODUCTIZED BUILD PACKAGES
            </span>
            <h2 className="section-title">Structured Engagement Tracks &amp; Timelines</h2>
            <p className="section-subtitle">
              Remove pricing and timeline ambiguity with fixed-scope pilots, 4–6 week SaaS
              launchpads, or embedded monthly product pods.
            </p>
          </div>

          <div className="sec-packages-grid">
            {BUILD_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="sol-card sec-package-card div-spotlight-card accent-rose"
                style={pkg.featured ? { borderColor: 'rgba(244, 63, 94, 0.5)' } : undefined}
                onMouseMove={handleSpotlightMove}
              >
                <div className="sec-package-top">
                  <span className="mono-badge" style={{ color: '#f43f5e' }}>{pkg.badge}</span>
                  <span
                    className="sec-package-duration"
                    style={{ background: 'rgba(244, 63, 94, 0.14)', color: 'var(--rose-accent-text)' }}
                  >
                    {pkg.duration}
                  </span>
                </div>

                <div>
                  <h3>{pkg.title}</h3>
                  <p className="sec-package-desc" style={{ marginTop: '0.45rem' }}>
                    {pkg.description}
                  </p>
                </div>

                <div>
                  <div className="sec-pillar-section-label" style={{ color: '#f43f5e' }}>
                    DELIVERABLES
                  </div>
                  <ul className="sec-pillar-list">
                    {pkg.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} style={{ color: '#f43f5e' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sec-package-cta">
                  <Link
                    to={`/contact?intent=strategy-call&division=software-saas&package=${pkg.id}`}
                    className={`btn ${pkg.featured ? 'btn-primary' : 'btn-outline'}`}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRE-BUILT ACCELERATORS (WHY YOU SHIP FASTER) */}
      <section className="section">
        <div className="container">
          <div className="sol-card saas-accelerators-shell">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="mono-badge" style={{ color: '#f43f5e' }}>
                PRE-BUILT ACCELERATORS
              </span>
              <h2 className="section-title">Why Anoraya Ships in 4–6 Weeks Without Cutting Corners</h2>
              <p className="section-subtitle" style={{ margin: '0.5rem 0 0' }}>
                Every SaaS engagement starts with our battle-tested, pre-engineered core modules
                already wired for production.
              </p>
            </div>

            <div className="saas-accelerator-grid">
              {PREBUILT_ACCELERATORS.map((mod) => (
                <div
                  key={mod.title}
                  className="saas-accelerator-item div-spotlight-card accent-rose"
                  onMouseMove={handleSpotlightMove}
                >
                  <CheckCircle2 size={18} style={{ color: '#f43f5e' }} />
                  <h4>{mod.title}</h4>
                  <p>{mod.detail}</p>
                </div>
              ))}
            </div>

            <div className="saas-accelerator-banner">
              <strong style={{ fontSize: '0.98rem', color: 'var(--text-primary)' }}>
                Clients only pay for their unique business logic, not boilerplate setup.
              </strong>
              <span className="saas-rose-chip">Included Out-of-the-Box</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECH STACK & INTEGRATION ECOSYSTEM */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="mono-badge" style={{ color: '#f43f5e' }}>
              TECH STACK &amp; INTEGRATIONS
            </span>
            <h2 className="section-title">Production Technology Matrix</h2>
          </div>

          <div className="saas-stack-rows">
            {TECH_ECOSYSTEM_ROWS.map((row) => (
              <div
                key={row.category}
                className="sol-card saas-stack-row div-spotlight-card accent-rose"
                onMouseMove={handleSpotlightMove}
              >
                <div className="saas-stack-row-label">{row.category}</div>
                <div className="saas-stack-pills">
                  {row.items.map((item) => (
                    <span key={item} className="saas-stack-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ENGINEERING CASE STUDIES (PROBLEM -> BUILD -> METRIC) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="mono-badge" style={{ color: '#f43f5e' }}>
              ENGINEERING CASE STUDIES
            </span>
            <h2 className="section-title">Problem &rarr; Build &rarr; Verified Outcome</h2>
          </div>

          <div className="saas-cases-grid-3">
            {SAAS_CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="sol-card case-card div-spotlight-card accent-rose"
                onMouseMove={handleSpotlightMove}
              >
                <span className="mono-badge" style={{ color: '#f43f5e' }}>{cs.badge}</span>
                <h3>{cs.title}</h3>
                <div>
                  <div className="case-block-label">PROBLEM</div>
                  <p>{cs.problem}</p>
                </div>
                <div>
                  <div className="case-block-label">BUILD</div>
                  <p>{cs.build}</p>
                </div>
                <div className="case-roi-row">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="case-roi-val" style={{ color: 'var(--rose-accent-text)' }}>{m.value}</div>
                      <div className="case-roi-label">{m.label}</div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. IP PROTECTION, DELIVERY CADENCE & FINAL CTA */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f43f5e' }}>
              IP PROTECTION &amp; DELIVERY CADENCE
            </span>
            <h2 className="section-title">Transparent Execution &amp; Day-1 Ownership</h2>
          </div>

          <div className="cap-grid-2">
            <article
              className="sol-card cap-card div-spotlight-card accent-rose"
              onMouseMove={handleSpotlightMove}
            >
              <span
                className="trust-pillar-icon"
                style={{ color: '#f43f5e', background: 'rgba(244,63,94,0.12)' }}
              >
                <CalendarCheck size={20} />
              </span>
              <h3>Weekly Sprint Demos</h3>
              <p>
                Working staging builds every Friday&mdash;no &ldquo;black box&rdquo; development.
                Review live features, API latency, and UI polish every week.
              </p>
            </article>

            <article
              className="sol-card cap-card div-spotlight-card accent-rose"
              onMouseMove={handleSpotlightMove}
            >
              <span
                className="trust-pillar-icon"
                style={{ color: '#f43f5e', background: 'rgba(244,63,94,0.12)' }}
              >
                <GitBranch size={20} />
              </span>
              <h3>Day-1 Repository Ownership</h3>
              <p>
                Code is pushed directly to your client GitHub/GitLab organization from commit #1.
                You retain 100% IP, cloud accounts, and deployment control.
              </p>
            </article>
          </div>

          <div className="sol-card sec-cta-box" style={{ borderColor: 'rgba(244, 63, 94, 0.35)' }}>
            <span className="mono-badge" style={{ color: '#f43f5e' }}>
              START YOUR BUILD
            </span>
            <h3>Have a product spec, Figma file, or AI workflow idea?</h3>
            <p className="section-subtitle" style={{ margin: 0 }}>
              Book a direct technical scoping call with our lead systems architect or submit your
              project brief for an architecture &amp; timeline breakdown within 24 hours.
            </p>
            <div className="sec-cta-actions">
              <Link
                to="/contact?intent=strategy-call&division=software-saas"
                className="btn btn-primary"
              >
                <span>Book a Technical Scoping Call</span>
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/contact?intent=project-brief&division=software-saas"
                className="btn btn-outline"
              >
                <span>Submit Product Brief</span>
                <ChevronRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
