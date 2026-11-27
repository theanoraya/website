import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  FileSearch,
  Lock,
  MessageSquareCode,
  Minus,
  Plus,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import './Home.css';
import './AIStudio.css';

interface StudioBlueprint {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  deliverables: string[];
  metrics: string[];
  pipelineTitle: string;
  steps: { name: string; tag: string }[];
  sampleLabel: string;
  sampleText: string;
  icon: typeof Bot;
}

const STUDIO_KPIS = [
  { value: '< 400ms', label: 'Hybrid RAG Retrieval' },
  { value: '100%', label: 'Private VPC & On-Prem' },
  { value: 'Zero', label: 'Public Model Training' },
];

const STUDIO_BLUEPRINTS: StudioBlueprint[] = [
  {
    id: 'agents',
    label: 'Autonomous AI Agents',
    badge: 'Multi-Agent Orchestration',
    title: 'Tool-Calling AI Agents That Execute Real Business Workflows',
    description:
      'Go beyond chat interfaces. We engineer stateful AI agents that query your ERP, update CRM pipelines, triage support tickets, and trigger approvals with strict human-in-the-loop guardrails.',
    deliverables: [
      'Deterministic state machines with LangGraph & tool-calling',
      'Role-based permissions & approval checkpoints for sensitive actions',
      'Automated fallback routing across frontier & open-weight models',
      'Full audit trail, cost telemetry & token-budget controls',
    ],
    metrics: ['ERP / CRM Sync', 'Human-in-the-Loop', 'Audit Logged'],
    pipelineTitle: 'agent-orchestrator.ts',
    steps: [
      { name: 'Intent Router & Context Loader', tag: '42ms' },
      { name: 'Tool Invocation (ERP / SQL / API)', tag: 'Typed Schema' },
      { name: 'Policy & PII Guardrail Check', tag: 'Verified' },
      { name: 'Action Commit & Slack/Email Digest', tag: 'Completed' },
    ],
    sampleLabel: 'Live Workflow Example',
    sampleText:
      '"Reconcile overdue GST invoices > ₹50,000, draft polite reminders with payment links, and escalate accounts > 45 days to Finance Lead."',
    icon: Bot,
  },
  {
    id: 'rag',
    label: 'Enterprise RAG & Search',
    badge: 'Private Knowledge Engine',
    title: 'Citation-Backed Answers Across Millions of Internal Docs',
    description:
      'Unify scattered PDFs, SOPs, Confluence pages, Google Drive, and SQL databases into a single permission-aware knowledge layer that never hallucinates without sources.',
    deliverables: [
      'Hybrid dense + sparse BM25 retrieval with cross-encoder reranking',
      'Document-level ACLs so employees only see authorized data',
      'Inline page & paragraph citations for every generated answer',
      'Continuous incremental indexing via webhooks & connectors',
    ],
    metrics: ['Hybrid Vector + BM25', 'ACL Enforced', 'Inline Citations'],
    pipelineTitle: 'rag-retrieval-pipeline.py',
    steps: [
      { name: 'Query Expansion & ACL Filter', tag: 'RBAC' },
      { name: 'Qdrant / pgvector Hybrid Search', tag: 'Top-25 Chunks' },
      { name: 'Cross-Encoder Reranker', tag: 'Top-5 Context' },
      { name: 'Grounded Synthesis + Source Links', tag: '99.4% Faithfulness' },
    ],
    sampleLabel: 'Enterprise Query Example',
    sampleText:
      '"Summarize our Q3 vendor SLA penalties in Maharashtra warehousing contracts and cite exact clause numbers." -> Returns 3 cited clauses in 380ms.',
    icon: Database,
  },
  {
    id: 'idp',
    label: 'Document & Vision AI',
    badge: 'Intelligent Document Processing',
    title: 'High-Accuracy Extraction for Invoices, KYC & Contracts',
    description:
      'Eliminate manual data entry from scanned PDFs, handwritten forms, GST invoices, and shipping manifests with layout-aware vision models and confidence-based review queues.',
    deliverables: [
      '99%+ field extraction on multi-page tables & Indian GST formats',
      'Automated PAN, Aadhaar, GSTIN & bank-statement verification',
      'Confidence scoring that routes low-certainty fields to reviewers',
      'Direct JSON / Tally / Zoho / SAP export pipelines',
    ],
    metrics: ['Vision + OCR', 'GST & KYC Ready', '90% Less Manual Entry'],
    pipelineTitle: 'idp-vision-worker.py',
    steps: [
      { name: 'Layout Detection & Deskewing', tag: 'PDF / Image' },
      { name: 'Multimodal Table & Field Extraction', tag: 'JSON Schema' },
      { name: 'GSTIN / Totals Cross-Validation', tag: 'Math Check' },
      { name: 'ERP Posting & Exception Queue', tag: 'Automated' },
    ],
    sampleLabel: 'Extraction Output Example',
    sampleText:
      'Parsed 48-line vendor tax invoice -> Extracted HSN codes, CGST/SGST split, and PO reference with 99.6% confidence in 1.4s.',
    icon: FileSearch,
  },
  {
    id: 'copilots',
    label: 'Voice & WhatsApp Copilots',
    badge: 'Omnichannel Conversational AI',
    title: 'Multilingual Customer & Field-Team Copilots at Scale',
    description:
      'Meet customers and field teams where they already are—WhatsApp, web chat, and voice—with low-latency conversational AI supporting English, Hindi, and regional languages.',
    deliverables: [
      'Official WhatsApp Business API & web widget integrations',
      'Sub-second streaming voice & text responses with barge-in',
      'Seamless warm handoff to human agents with full chat summary',
      'Order tracking, appointment booking & lead qualification flows',
    ],
    metrics: ['English + Hindi', 'WhatsApp & Web', 'Warm Human Handoff'],
    pipelineTitle: 'omnichannel-runtime.ts',
    steps: [
      { name: 'Speech / WhatsApp Webhook Ingest', tag: 'Streaming' },
      { name: 'Language Detection & Memory Fetch', tag: 'Session State' },
      { name: 'Catalog / Booking Tool Execution', tag: 'Live API' },
      { name: 'Natural Response or Agent Escalation', tag: '< 650ms' },
    ],
    sampleLabel: 'Omnichannel Interaction',
    sampleText:
      'Customer asks in Hinglish on WhatsApp for order status & GST invoice copy -> Copilot authenticates via OTP and sends PDF in 2 seconds.',
    icon: MessageSquareCode,
  },
];

const COMPACT_CAPABILITIES = [
  {
    icon: FileSearch,
    title: 'Document & OCR Pipelines',
    desc: 'Automated extraction for GST invoices, POs, contracts, and KYC with validation rules.',
  },
  {
    icon: Cpu,
    title: 'Model Routing & Fine-Tuning',
    desc: 'Route simple tasks to fast open models and complex reasoning to frontier LLMs to cut costs.',
  },
  {
    icon: ShieldCheck,
    title: 'Guardrails & AI Evals',
    desc: 'Automated hallucination checks, PII redaction, prompt-injection defense, and regression suites.',
  },
  {
    icon: Workflow,
    title: 'Legacy System Automation',
    desc: 'Bridge AI reasoning with Tally, Zoho, SAP, Salesforce, and custom REST/GraphQL backends.',
  },
];

const AI_STACK_MARQUEE = [
  'OpenAI GPT-4o',
  'Anthropic Claude',
  'Google Gemini',
  'Llama 3 & Mistral',
  'LangGraph & CrewAI',
  'Qdrant & pgvector',
  'vLLM & Ollama',
  'AWS Bedrock',
  'Azure OpenAI',
  'Weights & Biases',
];

const DEPLOYMENT_MODELS = [
  {
    icon: Sparkles,
    title: 'Managed Cloud AI',
    desc: 'Rapid deployment on isolated cloud tenants using enterprise APIs with zero data retention agreements.',
    tags: ['Fastest Launch', 'AWS Mumbai / GCP', 'Auto-Scaling'],
  },
  {
    icon: Lock,
    title: 'Private VPC & Hybrid',
    desc: 'All vector stores, orchestration, and telemetry run inside your own cloud VPC with private endpoints.',
    tags: ['SOC2 / ISO Ready', 'VPC Peering', 'RBAC & Audit'],
  },
  {
    icon: Server,
    title: 'On-Prem & Air-Gapped',
    desc: 'Self-hosted open-weight models (Llama, Qwen, Mistral) on dedicated GPUs for regulated finance & healthcare.',
    tags: ['Zero External Calls', 'vLLM / TensorRT', 'Full Sovereignty'],
  },
];

const AI_PROCESS = [
  {
    step: '01',
    title: 'Use-Case & ROI Audit',
    description:
      'Map high-friction workflows, define measurable accuracy & latency targets, and estimate token economics.',
  },
  {
    step: '02',
    title: 'Data & RAG Foundation',
    description:
      'Clean ingestion pipelines, smart chunking, metadata tagging, and permission-aware vector indexing.',
  },
  {
    step: '03',
    title: 'Agent Build & Evals',
    description:
      'Iterative prompt engineering, tool integration, and automated golden-dataset evaluations.',
  },
  {
    step: '04',
    title: 'Production & Guardrails',
    description:
      'VPC deployment with PII filtering, rate limiting, cost dashboards, and human feedback loops.',
  },
];

const AI_FAQS = [
  {
    q: 'Will our company data ever be used to train public AI models?',
    a: 'Never. We configure enterprise zero-data-retention APIs or deploy open-weight models inside your private VPC or on-premise servers so your proprietary data stays 100% yours.',
  },
  {
    q: 'How fast can we launch an AI pilot in production?',
    a: 'A focused RAG assistant or document-extraction pipeline typically reaches pilot in 2–4 weeks. Multi-agent workflows integrated with ERP/CRM systems take 4–8 weeks.',
  },
  {
    q: 'Are we locked into a single AI model provider?',
    a: 'No. Anoraya AI Studio builds model-agnostic orchestration layers—you can route across Gemini, Claude, OpenAI, or self-hosted Llama models based on cost, speed, and task complexity.',
  },
  {
    q: 'How do you prevent hallucinations and unsafe actions?',
    a: 'We combine strict grounding with source citations, typed JSON tool schemas, confidence thresholds, and human-approval gates for high-impact actions like refunds or financial postings.',
  },
];

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function AIStudio() {
  const [activeTab, setActiveTab] = useState<string>(STUDIO_BLUEPRINTS[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentBlueprint =
    STUDIO_BLUEPRINTS.find((bp) => bp.id === activeTab) ?? STUDIO_BLUEPRINTS[0];
  const BlueprintIcon = currentBlueprint.icon;

  return (
    <div className="ai-studio-page">
      {/* 1. SPLIT HERO WITH ANIMATED VECTOR ORCHESTRATION GRAPHIC */}
      <section className="ai-split-hero">
        <div className="container ai-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="ai-hero-copy"
          >
            <div className="pill-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>ANORAYA AI STUDIO &bull; ENTERPRISE INTELLIGENCE</span>
            </div>

            <h1 className="ai-hero-title">
              Build Production-Grade{' '}
              <span className="text-blue">AI Agents, RAG &amp; Automation</span>
            </h1>

            <p className="ai-hero-subtitle">
              We design, fine-tune, and deploy private AI systems that connect directly to
              your ERP, CRM, documents, and customer channels—with enterprise guardrails,
              full observability, and zero vendor lock-in.
            </p>

            <div className="ai-hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Book AI Architecture Review</span>
                <ArrowRight size={17} />
              </Link>
              <a href="#ai-workbench" className="btn btn-outline">
                <span>Explore Live Blueprints</span>
                <ChevronRight size={17} />
              </a>
            </div>

            <div className="ai-hero-kpis">
              {STUDIO_KPIS.map((kpi) => (
                <div key={kpi.label} className="ai-kpi-item">
                  <span className="ai-kpi-val">{kpi.value}</span>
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
                <span className="ai-float-dot" aria-hidden="true" />
                <span>Guardrails Active</span>
              </div>

              <svg
                viewBox="0 0 420 350"
                className="ai-hero-svg"
                role="img"
                aria-label="Anoraya AI orchestration vector diagram"
              >
                <defs>
                  <linearGradient id="aiCoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0158ff" />
                    <stop offset="100%" stopColor="#0099ff" />
                  </linearGradient>
                  <radialGradient id="aiHaloGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0099ff" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0158ff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Ambient halo */}
                <circle cx="210" cy="175" r="135" fill="url(#aiHaloGrad)" />

                {/* Orbiting dashed ring */}
                <circle
                  cx="210"
                  cy="175"
                  r="112"
                  fill="none"
                  stroke="#0185e6"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                  className="ai-svg-orbit"
                />

                {/* Animated connector paths */}
                <path
                  d="M 88 78 Q 148 118 210 175"
                  fill="none"
                  stroke="#0099ff"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                  className="ai-svg-dash"
                />
                <path
                  d="M 332 78 Q 272 118 210 175"
                  fill="none"
                  stroke="#0158ff"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                  className="ai-svg-dash"
                />
                <path
                  d="M 88 272 Q 148 232 210 175"
                  fill="none"
                  stroke="#0158ff"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                  className="ai-svg-dash"
                />
                <path
                  d="M 332 272 Q 272 232 210 175"
                  fill="none"
                  stroke="#0099ff"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                  className="ai-svg-dash"
                />

                {/* Outer capability nodes */}
                <g>
                  <rect x="28" y="48" width="118" height="44" rx="14" fill="#0f172a" stroke="#0099ff" strokeOpacity="0.5" />
                  <text x="87" y="75" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">
                    Vector RAG
                  </text>
                </g>

                <g>
                  <rect x="274" y="48" width="118" height="44" rx="14" fill="#0f172a" stroke="#0158ff" strokeOpacity="0.5" />
                  <text x="333" y="75" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">
                    LLM Router
                  </text>
                </g>

                <g>
                  <rect x="28" y="256" width="118" height="44" rx="14" fill="#0f172a" stroke="#0158ff" strokeOpacity="0.5" />
                  <text x="87" y="283" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">
                    ERP &amp; CRM Tools
                  </text>
                </g>

                <g>
                  <rect x="274" y="256" width="118" height="44" rx="14" fill="#0f172a" stroke="#0099ff" strokeOpacity="0.5" />
                  <text x="333" y="283" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">
                    Evals &amp; Audit
                  </text>
                </g>

                {/* Central AI Core */}
                <circle cx="210" cy="175" r="48" fill="url(#aiCoreGrad)" className="ai-svg-pulse" />
                <circle cx="210" cy="175" r="36" fill="#0b1120" fillOpacity="0.35" />
                <text x="210" y="171" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">
                  ANORAYA
                </text>
                <text x="210" y="188" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="700">
                  AI CORE
                </text>
              </svg>

              <div className="ai-float-badge bottom-right">
                <Zap size={14} className="text-blue" />
                <span>99.4% Citation Accuracy</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. MODEL & STACK MARQUEE */}
      <section className="marquee-section" aria-label="Supported AI models and frameworks">
        <div className="marquee-fade-left" />
        <div className="marquee-fade-right" />
        <div className="marquee-track">
          {[...AI_STACK_MARQUEE, ...AI_STACK_MARQUEE].map((item, idx) => (
            <div key={`${item}-${idx}`} className="marquee-chip">
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE AI STUDIO WORKBENCH */}
      <section id="ai-workbench" className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Interactive <span className="text-blue">AI Solution Blueprints</span>
            </h2>
            <p className="section-subtitle">
              Select a capability to inspect how Anoraya architects, governs, and ships
              production AI systems for your teams.
            </p>
          </div>

          <div className="ai-workbench-tabs" role="tablist" aria-label="AI Studio blueprints">
            {STUDIO_BLUEPRINTS.map((bp) => {
              const TabIcon = bp.icon;
              const isSelected = bp.id === currentBlueprint.id;
              return (
                <button
                  key={bp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ai-tab-btn${isSelected ? ' active' : ''}`}
                  onClick={() => setActiveTab(bp.id)}
                >
                  <TabIcon size={17} />
                  <span>{bp.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentBlueprint.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="ai-workbench-panel"
              role="tabpanel"
            >
              <div className="ai-workbench-info">
                <div className="ai-workbench-badge">
                  <BlueprintIcon size={15} />
                  <span>{currentBlueprint.badge}</span>
                </div>

                <h3>{currentBlueprint.title}</h3>
                <p className="ai-workbench-desc">{currentBlueprint.description}</p>

                <ul className="ai-deliverables-list">
                  {currentBlueprint.deliverables.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={17} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="ai-workbench-meta-row">
                  {currentBlueprint.metrics.map((tag) => (
                    <span key={tag} className="ai-meta-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <Link to="/contact" className="blue-arrow-link">
                    <span>Request a custom {currentBlueprint.label} demo</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="ai-pipeline-card">
                <div className="ai-pipeline-header">
                  <div className="ai-pipeline-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="ai-pipeline-title">
                    <Zap size={15} className="text-blue" />
                    <span>{currentBlueprint.pipelineTitle}</span>
                  </span>
                  <span className="ai-status-pill">Live</span>
                </div>

                <div className="ai-pipeline-steps">
                  {currentBlueprint.steps.map((step, index) => (
                    <div key={step.name} className="ai-pipeline-step">
                      <div className="ai-pipeline-step-left">
                        <span className="ai-step-idx">{index + 1}</span>
                        <span>{step.name}</span>
                      </div>
                      <span className="ai-pipeline-step-tag">{step.tag}</span>
                    </div>
                  ))}
                </div>

                <div className="ai-sample-box">
                  <span className="ai-sample-label">{currentBlueprint.sampleLabel}</span>
                  <p className="ai-sample-text">{currentBlueprint.sampleText}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. TWO-TIER CAPABILITIES SHOWCASE WITH VECTOR MINI-GRAPHICS */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              End-to-End <span className="text-blue">AI Engineering Capabilities</span>
            </h2>
            <p className="section-subtitle">
              Flagship agentic architectures paired with the foundational pipelines
              required for reliable enterprise AI.
            </p>
          </div>

          <div className="ai-featured-cap-grid">
            <div
              className="ai-spotlight-card ai-featured-cap-card"
              onMouseMove={handleSpotlightMove}
            >
              <div>
                <div className="solid-icon-badge">
                  <Bot size={20} />
                </div>
                <h3>Multi-Agent Orchestration</h3>
                <p>
                  Coordinated planner, researcher, and executor agents with deterministic
                  state machines, retry logic, and human approval checkpoints.
                </p>
              </div>
              <div className="ai-mini-vector" aria-hidden="true">
                <svg width="74" height="74" viewBox="0 0 74 74" fill="none">
                  <circle cx="37" cy="37" r="14" stroke="#0158ff" strokeWidth="2.5" />
                  <circle cx="15" cy="18" r="6" fill="#0099ff" />
                  <circle cx="59" cy="18" r="6" fill="#0158ff" />
                  <circle cx="37" cy="61" r="6" fill="#0099ff" />
                  <path d="M20 22 L28 29 M54 22 L46 29 M37 51 L37 55" stroke="#0185e6" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <div
              className="ai-spotlight-card ai-featured-cap-card"
              onMouseMove={handleSpotlightMove}
            >
              <div>
                <div className="solid-icon-badge">
                  <Database size={20} />
                </div>
                <h3>Private Enterprise RAG</h3>
                <p>
                  Hybrid vector + keyword search over PDFs, ERPs, and SQL databases with
                  strict document-level ACLs and inline source citations.
                </p>
              </div>
              <div className="ai-mini-vector" aria-hidden="true">
                <svg width="74" height="74" viewBox="0 0 74 74" fill="none">
                  <rect x="14" y="14" width="46" height="12" rx="6" stroke="#0158ff" strokeWidth="2.4" />
                  <rect x="14" y="31" width="46" height="12" rx="6" stroke="#0099ff" strokeWidth="2.4" />
                  <rect x="14" y="48" width="46" height="12" rx="6" stroke="#0158ff" strokeWidth="2.4" />
                  <circle cx="24" cy="20" r="2.5" fill="#0099ff" />
                  <circle cx="24" cy="37" r="2.5" fill="#0158ff" />
                  <circle cx="24" cy="54" r="2.5" fill="#0099ff" />
                </svg>
              </div>
            </div>
          </div>

          <div className="ai-compact-cap-grid">
            {COMPACT_CAPABILITIES.map((cap) => {
              const CapIcon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="ai-spotlight-card ai-compact-cap-card"
                  onMouseMove={handleSpotlightMove}
                >
                  <div className="soft-icon-badge">
                    <CapIcon size={22} />
                  </div>
                  <div>
                    <h3>{cap.title}</h3>
                    <p>{cap.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DEPLOYMENT & SECURITY MODELS */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Flexible <span className="text-blue">Security &amp; Deployment</span>
            </h2>
            <p className="section-subtitle">
              Choose the hosting topology that matches your compliance, latency, and data
              residency requirements.
            </p>
          </div>

          <div className="ai-deploy-grid">
            {DEPLOYMENT_MODELS.map((model) => {
              const ModelIcon = model.icon;
              return (
                <div
                  key={model.title}
                  className="ai-spotlight-card ai-deploy-card"
                  onMouseMove={handleSpotlightMove}
                >
                  <div className="solid-icon-badge">
                    <ModelIcon size={20} />
                  </div>
                  <h3>{model.title}</h3>
                  <p>{model.desc}</p>
                  <div className="ai-deploy-tags">
                    {model.tags.map((tag) => (
                      <span key={tag} className="ai-deploy-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CONNECTED AI DELIVERY TIMELINE RAIL */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              From Idea to <span className="text-blue">Evaluated AI in Weeks</span>
            </h2>
            <p className="section-subtitle">
              A disciplined engineering workflow built around measurable accuracy, cost
              control, and security.
            </p>
          </div>

          <div className="ai-timeline-rail">
            {AI_PROCESS.map((step) => (
              <div
                key={step.step}
                className="ai-spotlight-card ai-timeline-step"
                onMouseMove={handleSpotlightMove}
              >
                <span className="ai-timeline-dot">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FULL-BLEED GRADIENT AI STUDIO CTA BANNER */}
      <section className="section">
        <div className="container">
          <div className="ai-banner-cta">
            <div className="ai-banner-inner">
              <h2>Ready to Launch Your Enterprise AI Initiative?</h2>
              <p>
                Schedule a 30-minute AI architecture session with our engineers. Leave
                with a clear technical blueprint, security model, and ROI estimate.
              </p>
              <div className="hero-cta-row">
                <Link to="/contact" className="btn ai-banner-btn-light">
                  <span>Book AI Consultation</span>
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/services?category=AI%20%26%20Automation"
                  className="btn ai-banner-btn-ghost"
                >
                  <span>View AI Services</span>
                  <ChevronRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. AI STUDIO FAQ ACCORDION */}
      <section className="section">
        <div className="container faq-split-grid">
          <div className="faq-left">
            <h2 className="section-title">AI Studio FAQs</h2>
            <p className="section-subtitle">
              Have specific data residency or model compliance questions?{' '}
              <Link to="/contact" className="blue-inline-link">
                Talk to our AI engineering team.
              </Link>
            </p>
          </div>

          <div className="faq-list">
            {AI_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
