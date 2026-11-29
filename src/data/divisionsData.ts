export type DivisionAccent = 'cyan' | 'emerald' | 'amber';

export interface DivisionOverview {
  id: 'engineering-ai' | 'security-cloud' | 'growth';
  number: string;
  name: string;
  route: string;
  accent: DivisionAccent;
  tag: string;
  buyerPersona: string;
  summary: string;
  capabilities: string[];
  ctaLabel: string;
}

export interface ArchNode {
  id: string;
  stage: string;
  title: string;
  technologies: string[];
  securityControl: string;
  description: string;
}

export interface CaseStudyItem {
  id: string;
  division: 'engineering-ai' | 'security-cloud' | 'growth';
  clientProfile: string;
  title: string;
  problem: string;
  architecture: string;
  roiMetrics: { label: string; value: string }[];
}

export interface VaptFinding {
  id: string;
  vulnerabilityClass: string;
  asset: string;
  cvssScore: string;
  severity: 'High' | 'Medium' | 'Low';
  status: 'Remediated' | 'Verified';
  remediationSummary: string;
  patchSnippet: string;
}

export const TRUST_BAR_ITEMS = [
  {
    code: '01',
    title: 'Zero-Trust Security Practices',
    detail: 'Isolated staging enclaves, least-privilege IAM, and encrypted credential vaults.',
  },
  {
    code: '02',
    title: 'NDA-First Engagement',
    detail: 'Mutual NDA executed prior to architecture review or repository access.',
  },
  {
    code: '03',
    title: 'Time-Zone Overlap (US/EU/APAC)',
    detail: 'Guaranteed 4+ hours daily overlap across EST, GMT, CET, and GST.',
  },
  {
    code: '04',
    title: 'Dedicated Engineering Pods',
    detail: 'Senior full-stack, AI, and DevSecOps engineers embedded in your Slack & Jira.',
  },
  {
    code: '05',
    title: 'Transparent Milestone Billing',
    detail: 'Fixed SOW deliverables, Git-verified acceptance criteria, and milestone invoicing.',
  },
];

export const DIVISION_CARDS: DivisionOverview[] = [
  {
    id: 'engineering-ai',
    number: '01',
    name: 'Anoraya Engineering & AI',
    route: '/engineering-ai',
    accent: 'cyan',
    tag: 'DIVISION 01 • SOFTWARE & AI SYSTEMS',
    buyerPersona: 'For CTOs, VPs of Engineering, and Product Founders',
    summary:
      'Custom web and mobile platforms, production RAG knowledge systems, and autonomous workflow agents engineered for scale and maintainability.',
    capabilities: ['Next.js / React / Flutter', 'Go / Python', 'RAG & Vector Pipelines', 'Enterprise SaaS MVPs'],
    ctaLabel: 'Enter Engineering & AI',
  },
  {
    id: 'security-cloud',
    number: '02',
    name: 'Anoraya Security & Cloud',
    route: '/security-cloud',
    accent: 'emerald',
    tag: 'DIVISION 02 • INFRASTRUCTURE & APPSEC',
    buyerPersona: 'For CISOs, Security Leads, and Regulated Enterprises',
    summary:
      'Hardened cloud architectures, encrypted document and secret vaults, VAPT audits, and automated compliance readiness.',
    capabilities: ['AWS / GCP Zero-Trust', 'AES-256 Secret Vaults', 'VAPT (CVSS v3.1)', 'SOC2 / ISO 27001 / GDPR'],
    ctaLabel: 'Enter Security & Cloud',
  },
  {
    id: 'growth',
    number: '03',
    name: 'Anoraya Growth',
    route: '/growth',
    accent: 'amber',
    tag: 'DIVISION 03 • ACQUISITION & REVENUE SYSTEMS',
    buyerPersona: 'For CMOs, CROs, and B2B Demand Teams',
    summary:
      'Programmatic SEO architectures, AI-assisted short-form video pipelines, and attribution-backed performance acquisition.',
    capabilities: ['Programmatic SEO', 'AI Content Engines', 'B2B Pipeline Gen', 'CRM Attribution'],
    ctaLabel: 'Enter Anoraya Growth',
  },
];

export const GLOBAL_OFFSHORING_PILLARS = [
  {
    code: '01 / IP & REPOSITORY SOVEREIGNTY',
    title: '100% IP & Code Ownership from Day 1',
    description:
      'All source code, Terraform modules, cloud keys, Figma files, and LLM prompts are committed directly into your GitHub/GitLab organization and cloud accounts. Zero proprietary lock-in.',
  },
  {
    code: '02 / SYNCHRONOUS COLLABORATION',
    title: 'Guaranteed 4+ Hours Daily Time-Zone Overlap',
    description:
      'Dedicated engineering and security pods align shifts to guarantee 4+ hours of live overlap with US (EST/PST), UK/EU (GMT/CET), and Middle East (GST) teams for standups and incident response.',
  },
  {
    code: '03 / PROCUREMENT CLARITY',
    title: 'International MSA, SOW & Milestone Escrow',
    description:
      'Standard international Master Services Agreements (MSA), clear Statements of Work (SOW) with Git-verified acceptance criteria, and milestone-based invoicing or escrow protection.',
  },
];

export const ENGINEERING_ARCH_NODES: ArchNode[] = [
  {
    id: 'ingest',
    stage: 'STAGE 01',
    title: 'Data Ingestion & ACL Sync',
    technologies: ['Python', 'S3 / GCS', 'PostgreSQL', 'PII Redaction'],
    securityControl: 'Pre-indexing PII scrubbing & document-level RBAC metadata tagging',
    description:
      'Connectors ingest PDFs, Notion workspaces, SQL tables, and APIs, applying deterministic chunking and tenant-scoped access control lists before embedding.',
  },
  {
    id: 'vector',
    stage: 'STAGE 02',
    title: 'Vector DB & Hybrid Index',
    technologies: ['pgvector', 'Qdrant', 'BM25 Hybrid', 'Redis Cache'],
    securityControl: 'Row-level security (RLS) isolation per tenant & organization',
    description:
      'Combines dense semantic embeddings with sparse BM25 keyword search and cross-encoder reranking for sub-200ms high-recall retrieval.',
  },
  {
    id: 'orchestration',
    stage: 'STAGE 03',
    title: 'LLM Orchestration & Guardrails',
    technologies: ['LangGraph', 'Go Workers', 'Schema Validation', 'Zero-Retention LLM'],
    securityControl: 'Prompt-injection filtering, strict JSON schema output & grounding checks',
    description:
      'Deterministic state-machine orchestration executes tool calls, enforces citation grounding, and blocks unverified claims prior to streaming.',
  },
  {
    id: 'delivery',
    stage: 'STAGE 04',
    title: 'API & Frontend Delivery',
    technologies: ['FastAPI / Go', 'Next.js', 'Flutter', 'OpenTelemetry'],
    securityControl: 'OIDC/SAML SSO, rate limiting & immutable inference audit logs',
    description:
      'Streams token-by-token responses with clickable source citations to web and mobile clients, complete with latency and cost telemetry.',
  },
];

export const SECURITY_ARCH_NODES: ArchNode[] = [
  {
    id: 'edge',
    stage: 'LAYER 01',
    title: 'Zero-Trust Edge & mTLS',
    technologies: ['TLS 1.3 (PFS)', 'Cloudflare / AWS WAF', 'OIDC / SAML'],
    securityControl: 'Strict cipher suites, mutual TLS & automated bot/rate-limit enforcement',
    description:
      'Every external and service-to-service request terminates over TLS 1.3 with forward secrecy and identity-aware proxy verification.',
  },
  {
    id: 'iam',
    stage: 'LAYER 02',
    title: 'IAM Role Isolation',
    technologies: ['AWS STS', 'GCP Workload Identity', 'Kubernetes RBAC'],
    securityControl: 'Short-lived 15-minute credentials; zero static long-lived keys',
    description:
      'Workloads assume least-privilege IAM roles scoped by resource ARN and principal tags, eliminating lateral movement paths.',
  },
  {
    id: 'vault',
    stage: 'LAYER 03',
    title: 'Encrypted Vault & KMS/HSM',
    technologies: ['AES-256-GCM', 'AWS KMS / HashiCorp Vault', 'Envelope Encryption'],
    securityControl: 'Per-object Data Encryption Keys (DEKs) + 90-day automated KEK rotation',
    description:
      'Documents and secrets are encrypted with unique per-object DEKs wrapped by hardware-backed KMS master keys.',
  },
  {
    id: 'siem',
    stage: 'LAYER 04',
    title: 'SIEM & Threat Telemetry',
    technologies: ['Falco', 'CloudTrail', 'Trivy SBOM', 'PagerDuty'],
    securityControl: 'Immutable append-only audit logs & real-time anomaly alerting',
    description:
      'Continuous runtime syscall monitoring, container vulnerability scanning, and automated compliance evidence collection.',
  },
];

export const GROWTH_ARCH_NODES: ArchNode[] = [
  {
    id: 'programmatic',
    stage: 'INPUT 01',
    title: 'Programmatic SEO & Schema',
    technologies: ['Next.js SSG/ISR', 'JSON-LD Schema', 'Intent Clustering'],
    securityControl: 'Automated canonicalization & Core Web Vitals performance budgets',
    description:
      'Structured datasets power hundreds of high-intent comparison, integration, and regional landing pages with clean internal link graphs.',
  },
  {
    id: 'content-engine',
    stage: 'INPUT 02',
    title: 'AI Content & Video Engine',
    technologies: ['FFmpeg Pipelines', 'Editorial QA', 'LinkedIn / YouTube Shorts'],
    securityControl: 'Human-in-the-loop technical accuracy & brand voice verification',
    description:
      'Converts engineering releases, case studies, and webinars into short-form video explainers and distribution-ready technical assets.',
  },
  {
    id: 'conversion',
    stage: 'STAGE 03',
    title: 'Conversion & Lead Capture',
    technologies: ['Interactive Calculators', 'Server-Side GTM', 'UTM Governance'],
    securityControl: 'GDPR-compliant consent & zero-drop server-side event forwarding',
    description:
      'High-contrast landing surfaces and interactive diagnostic tools qualify buyer intent before routing to sales.',
  },
  {
    id: 'crm',
    stage: 'STAGE 04',
    title: 'CRM & Closed-Won Attribution',
    technologies: ['HubSpot / Salesforce', 'Apollo / Clearbit', 'ROAS Telemetry'],
    securityControl: 'Multi-touch revenue attribution tied to actual SQLs and pipeline',
    description:
      'Every impression, click, and organic session is reconciled against CRM deal stages to govern CAC and ROAS.',
  },
];

export const TECH_STACK_MATRIX = [
  {
    category: 'Frontend & Mobile',
    items: ['Next.js (App Router)', 'React 19', 'TypeScript', 'Tailwind / CSS', 'Flutter'],
  },
  {
    category: 'Backend & Systems',
    items: ['Go (Gin / Fiber)', 'Python (FastAPI)', 'Node.js', 'gRPC / GraphQL', 'PostgreSQL & Redis'],
  },
  {
    category: 'AI & Orchestration',
    items: ['Gemini / OpenAI / Anthropic', 'vLLM (Self-Hosted)', 'LangGraph', 'Qdrant / pgvector', 'Ragas Eval'],
  },
  {
    category: 'Cloud & QA',
    items: ['Docker & Kubernetes', 'Terraform', 'GitHub Actions', 'Playwright', 'Vitest / Pytest'],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'logistics-rag',
    division: 'engineering-ai',
    clientProfile: 'European Freight & Cold-Chain Operator (UK / EU)',
    title: 'Multi-Region Logistics Intelligence & RAG Dispatch Copilot',
    problem:
      'Dispatchers spent 18–25 minutes per exception manually cross-referencing customs tariffs, carrier SLAs, and cold-chain compliance PDFs across 14 regional folders.',
    architecture:
      'Python/FastAPI ingestion pipeline with OCR and semantic chunking into pgvector with tenant-level row security. Go API gateway fronting a streaming Next.js operator console with clickable citation linking and zero-retention LLM endpoints.',
    roiMetrics: [
      { label: 'Exception Resolution', value: '-68% Time' },
      { label: 'Citation Accuracy', value: '99.4%' },
      { label: 'PII Leakage', value: '0 Incidents' },
    ],
  },
  {
    id: 'fintech-saas',
    division: 'engineering-ai',
    clientProfile: 'US-Based Commercial Lending & Treasury Platform',
    title: 'High-Concurrency FinTech SaaS Platform & Mobile Companion',
    problem:
      'Legacy monolith caused 4.2s dashboard load times and blocked onboarding of enterprise borrowers requiring custom multi-step approval workflows.',
    architecture:
      'Strangler-fig migration to Go microservices and Next.js App Router with Flutter mobile apps for executive sign-offs. Event-driven ledger reconciliation on PostgreSQL and Redis.',
    roiMetrics: [
      { label: 'p95 API Latency', value: '-81% (780ms)' },
      { label: 'Time to Production', value: '9 Weeks' },
      { label: 'Borrower Throughput', value: '3.4x' },
    ],
  },
  {
    id: 'vault-soc2',
    division: 'security-cloud',
    clientProfile: 'MENA Regulated Healthcare & Diagnostics Network',
    title: 'Zero-Trust Encrypted Document Vault & SOC2 Readiness',
    problem:
      'Clinical records and partner APIs lacked envelope encryption, IAM role isolation, and centralized audit logging required for enterprise hospital procurement.',
    architecture:
      'Deployed AWS KMS envelope encryption (AES-256-GCM) with VPC micro-segmentation, OIDC workload identity, and Falco/CloudTrail SIEM pipelines.',
    roiMetrics: [
      { label: 'Critical VAPT Findings', value: '0 Remaining' },
      { label: 'Audit Prep Time', value: '-60%' },
      { label: 'Key Rotation', value: 'Automated 90d' },
    ],
  },
  {
    id: 'b2b-pseo',
    division: 'growth',
    clientProfile: 'US / UK B2B Developer Infrastructure SaaS',
    title: 'Programmatic SEO Architecture & AI Video Demand Engine',
    problem:
      'Over-reliance on high-CPC paid search with flat non-branded organic pipeline and no attribution linking content to CRM SQLs.',
    architecture:
      'Deployed 420 programmatic integration and comparison pages with JSON-LD schema, paired with an AI-assisted short-form video workflow and server-side HubSpot attribution.',
    roiMetrics: [
      { label: 'Organic Traffic (6m)', value: '+826%' },
      { label: 'Non-Branded SQLs', value: '18 -> 114/mo' },
      { label: 'Blended Pipeline ROAS', value: '4.1x' },
    ],
  },
];

export const VAPT_SAMPLE_FINDINGS: VaptFinding[] = [
  {
    id: 'ANR-SEC-01',
    vulnerabilityClass: 'Broken Object Level Authorization (IDOR)',
    asset: 'GET /api/v2/invoices/{id}',
    cvssScore: '8.6',
    severity: 'High',
    status: 'Remediated',
    remediationSummary:
      'Enforced tenant-scoped ownership assertion in auth middleware prior to repository lookup.',
    patchSnippet: `if invoice.TenantID != authCtx.TenantID {\n  return ErrForbidden("resource outside tenant scope")\n}`,
  },
  {
    id: 'ANR-SEC-02',
    vulnerabilityClass: 'Over-Permissive EKS Worker IAM Role',
    asset: 'arn:aws:iam::***:role/eks-worker',
    cvssScore: '7.4',
    severity: 'High',
    status: 'Remediated',
    remediationSummary:
      'Replaced s3:* wildcard with bucket-specific GetObject/PutObject scoped by KMS key condition.',
    patchSnippet: `"Action": ["s3:GetObject", "s3:PutObject"],\n"Resource": "arn:aws:s3:::anoraya-vault-prod/*"`,
  },
  {
    id: 'ANR-SEC-03',
    vulnerabilityClass: 'Missing CSP & HSTS Security Headers',
    asset: 'app.redacted-client.io',
    cvssScore: '5.3',
    severity: 'Medium',
    status: 'Verified',
    remediationSummary:
      'Applied strict Content-Security-Policy nonce and max-age=63072000; includeSubDomains at ingress.',
    patchSnippet: `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`,
  },
  {
    id: 'ANR-SEC-04',
    vulnerabilityClass: 'Container Workload Running as Root (UID 0)',
    asset: 'docker.io/redacted/worker:1.4',
    cvssScore: '4.8',
    severity: 'Medium',
    status: 'Remediated',
    remediationSummary:
      'Migrated Dockerfile to distroless non-root UID 10001 with readOnlyRootFilesystem: true.',
    patchSnippet: `USER 10001:10001\n# PodSecurityContext: readOnlyRootFilesystem: true`,
  },
];

export const RAG_SANDBOX_CORPUS = [
  {
    id: 'soc2-policy',
    label: 'SOC2 Incident Policy (PDF)',
    samplePrompt: 'What is the incident escalation SLA for Sev-1 breaches?',
    response:
      'Per Section 4.2 of the SOC2 Incident Response Policy, Sev-1 security incidents require automated SIEM triage within 15 minutes, CISO notification within 30 minutes, and preliminary customer advisory within 4 hours of confirmation.',
    citations: ['SOC2_Policy_v3.pdf • p.14 ¶2', 'Escalation_Matrix.xlsx • Row 3', 'Runbook_Sev1.md • L42'],
    telemetry: 'Retrieval: 118ms • Rerank: 34ms • Guardrail: PASSED • Grounding: 0.98',
  },
  {
    id: 'api-spec',
    label: 'API Spec v3.2 (Markdown)',
    samplePrompt: 'Show rate-limit headers for the /v2/ingest endpoint.',
    response:
      'The POST /v2/ingest endpoint enforces a token-bucket limit of 120 requests/min per tenant key and returns X-RateLimit-Limit, X-RateLimit-Remaining, and Retry-After (seconds) headers on HTTP 429.',
    citations: ['api-v3.2-openapi.yaml • L210', 'Gateway_Limits.md • Section 2.1'],
    telemetry: 'Retrieval: 94ms • Rerank: 28ms • Guardrail: PASSED • Grounding: 0.99',
  },
  {
    id: 'logistics-sla',
    label: 'Logistics SLA Contract (DOCX)',
    samplePrompt: 'What temperature excursion threshold triggers cold-chain penalty?',
    response:
      'Clause 7.4 specifies that any continuous excursion above +8.0°C for more than 20 minutes during EU cross-border transit triggers an automatic 12% freight credit and mandatory QA batch hold.',
    citations: ['EU_ColdChain_SLA_2026.docx • Clause 7.4', 'Telemetry_Spec.pdf • p.6'],
    telemetry: 'Retrieval: 132ms • Rerank: 41ms • Guardrail: PASSED • Grounding: 0.97',
  },
];

