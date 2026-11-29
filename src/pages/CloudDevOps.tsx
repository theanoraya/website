import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cloud,
  CloudCog,
  Container,
  DollarSign,
  GitBranch,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import './AIStudio.css';
import './DivisionPages.css';

const DEVOPS_KPIS = [
  { value: '99.99%', label: 'Multi-AZ Availability' },
  { value: '< 6 Min', label: 'Blue-Green Rollbacks' },
  { value: '100%', label: 'Terraform IaC State' },
];

const DEVOPS_BLUEPRINTS = [
  {
    id: 'k8s',
    label: 'Kubernetes & Containers',
    badge: 'EKS / GKE Production Clusters',
    title: 'Hardened Kubernetes Clusters with Autoscaling & Pod Security',
    description:
      'We design production EKS/GKE clusters with Karpenter/GKE Autopilot scaling, distroless non-root containers, and Cilium/Calico network policies.',
    deliverables: [
      'Multi-AZ EKS / GKE provisioning via modular Terraform',
      'Distroless non-root containers + Trivy SBOM & CVE gates',
      'Horizontal & cluster autoscaling tuned for cost efficiency',
      'ArgoCD GitOps continuous delivery with instant rollback',
    ],
    metrics: ['EKS / GKE', 'ArgoCD GitOps', 'Non-Root Pods'],
    pipelineTitle: 'eks-gitops-sync.yaml',
    steps: [
      { name: 'Container Build & Cosign Image Sign', tag: 'SBOM' },
      { name: 'Trivy Critical CVE Policy Gate', tag: '0 Critical' },
      { name: 'ArgoCD Canary Rollout (10% -> 100%)', tag: 'Healthy' },
      { name: 'Prometheus & Falco Runtime Watch', tag: '99.99% SLA' },
    ],
    icon: Container,
  },
  {
    id: 'iac',
    label: 'Terraform & Multi-Cloud',
    badge: 'Reproducible Infrastructure-as-Code',
    title: 'Zero Click-Ops Cloud Environments Owned Inside Your Org',
    description:
      'Every VPC, RDS cluster, Redis node, and IAM role is version-controlled in Terraform with remote state locking and drift detection.',
    deliverables: [
      'Modular Terraform for AWS, GCP, and hybrid Linux fleets',
      'Remote encrypted state (S3 + DynamoDB / GCS) with PR plans',
      'FinOps tagging & right-sizing reducing cloud waste 25–40%',
      'Automated disaster recovery & cross-region snapshot drills',
    ],
    metrics: ['Terraform', 'FinOps Tuned', 'Zero Click-Ops'],
    pipelineTitle: 'terraform-plan-apply.hcl',
    steps: [
      { name: 'PR Lint & tfsec Static Analysis', tag: 'Passed' },
      { name: 'State-Locked Plan Diff Review', tag: 'Approved' },
      { name: 'Automated Apply & Health Probes', tag: 'Provisioned' },
      { name: 'Nightly Drift & Cost Anomaly Check', tag: 'Clean' },
    ],
    icon: CloudCog,
  },
  {
    id: 'sre',
    label: 'Observability & 24/7 SRE',
    badge: 'OpenTelemetry & Incident Response',
    title: 'Full-Stack Traces, Logs & Error Budgets Before Users Notice',
    description:
      'Unified Grafana, Prometheus, Loki, and OpenTelemetry instrumentation with PagerDuty/Slack escalation runbooks.',
    deliverables: [
      'End-to-end distributed tracing across Go, Python & Next.js',
      'SLO / Error-budget alerting to eliminate alert fatigue',
      'Automated database backup verification & chaos drills',
      '4+ hr daily US/UK/EU overlap + 24/7 Sev-1 on-call option',
    ],
    metrics: ['OpenTelemetry', 'Grafana / Loki', 'Sev-1 SLA'],
    pipelineTitle: 'slo-alert-rules.promql',
    steps: [
      { name: 'OTel Collector Trace & Metric Ingest', tag: '15s Scrape' },
      { name: 'SLO Burn-Rate Anomaly Evaluation', tag: 'Normal' },
      { name: 'Automated Runbook Context Dispatch', tag: 'Slack / PD' },
      { name: 'Post-Incident Blameless RCA', tag: 'Documented' },
    ],
    icon: Activity,
  },
];

const DEVOPS_PILLARS = [
  {
    icon: Cloud,
    title: 'Multi-Cloud Architecture & Migration',
    summary:
      'Cloud-agnostic AWS, GCP, Azure, and bare-metal Linux setups; VPC network isolation; high-availability clustering; and zero-downtime monolith-to-cloud migrations.',
    tech: ['AWS / GCP / Azure', 'Bare-Metal Linux', 'VPC Isolation', 'Zero-Downtime'],
  },
  {
    icon: ShieldCheck,
    title: 'Shift-Left CI/CD & Supply Chain Security',
    summary:
      'Automated GitHub Actions / GitLab CI pipelines embedded with SAST/DAST scanning, secret detection, SBOM (Software Bill of Materials) generation, and signed container images.',
    tech: ['GitHub Actions', 'SAST / DAST', 'SBOM', 'Signed Images'],
  },
  {
    icon: Container,
    title: 'Kubernetes, Containers & Progressive Delivery',
    summary:
      'Production EKS/GKE/self-hosted K8s management, Docker hardening, GitOps workflows (ArgoCD), and canary/blue-green rollouts with automated metric-based rollbacks.',
    tech: ['EKS / GKE / K3s', 'ArgoCD GitOps', 'Canary Rollouts', 'Docker Hardening'],
  },
  {
    icon: DollarSign,
    title: 'FinOps (Cloud Cost Optimization) & Observability',
    summary:
      'Rightsizing compute/RDS instances, spot-instance orchestration, egress traffic reduction, and full-stack Prometheus, Grafana, and OpenTelemetry alerting.',
    tech: ['FinOps (-25–45%)', 'Spot Orchestration', 'Prometheus / Grafana', 'OpenTelemetry'],
  },
];

const PIPELINE_STAGES = [
  {
    id: 'stage-1',
    stage: 'STAGE 01',
    title: 'Commit & Pre-Flight',
    summary:
      'Every pull request triggers automated secret scanning (Gitleaks), static code analysis (SAST), and dependency/license checks (SCA) before any build runs.',
    gates: ['Gitleaks Secret Detection', 'Semgrep / SonarQube SAST', 'Dependency & License SCA'],
    status: 'BLOCKING GATE',
    metric: '< 45s PR Feedback',
  },
  {
    id: 'stage-2',
    stage: 'STAGE 02',
    title: 'Build & Artifact Signing',
    summary:
      'Rootless multi-stage Docker builds, container CVE scanning (Trivy), CycloneDX SBOM generation, and cryptographic Cosign image signing.',
    gates: ['Rootless Distroless Build', 'Trivy Critical CVE Gate', 'Cosign + SBOM Attestation'],
    status: 'SIGNED ARTIFACT',
    metric: '0 Critical CVEs',
  },
  {
    id: 'stage-3',
    stage: 'STAGE 03',
    title: 'Infrastructure as Code (IaC) Gate',
    summary:
      'Terraform and Helm policy-as-code validation (Checkov/OPA) blocks misconfigured ports, unencrypted volumes, or open S3 buckets prior to apply.',
    gates: ['Checkov / OPA Policy Gate', 'Terraform Plan State Lock', 'Least-Privilege IAM Diff'],
    status: 'POLICY ENFORCED',
    metric: 'Zero Click-Ops',
  },
  {
    id: 'stage-4',
    stage: 'STAGE 04',
    title: 'Progressive Release & Runtime',
    summary:
      'ArgoCD canary traffic shifting (5% → 25% → 100%) with automated Prometheus latency/error-rate rollback and Falco runtime anomaly alerts.',
    gates: ['Canary Shift (5% → 25% → 100%)', 'Automated Metric Rollback', 'Falco & OTel Runtime Alerts'],
    status: 'LIVE PRODUCTION',
    metric: '< 15s Auto-Rollback',
  },
];

const DEVOPS_PACKAGES = [
  {
    id: 'finops-teardown',
    badge: 'TRACK 01',
    duration: '1 Week',
    title: 'Cloud FinOps & Architecture Teardown',
    description:
      'Deep audit of your AWS/GCP/Linux bill, database bottlenecks, and security posture—delivered with a step-by-step cost-reduction roadmap (typically saves 25–45%).',
    deliverables: [
      'Line-by-line compute, RDS & egress waste audit',
      'Kubernetes & database bottleneck profiling',
      'IAM & network security posture findings',
      'Prioritized 30/60/90-day savings roadmap',
    ],
    ctaLabel: 'Book FinOps Teardown',
    featured: false,
  },
  {
    id: 'zero-touch-devsecops',
    badge: 'TRACK 02 • MOST POPULAR',
    duration: '2 Weeks',
    title: 'Zero-Touch DevSecOps Pipeline Setup',
    description:
      'End-to-end Terraform IaC setup + automated CI/CD pipeline with SAST, container scanning, secrets vault integration, and staging/production parity.',
    deliverables: [
      'Modular Terraform IaC inside your GitHub/GitLab org',
      'CI/CD with Gitleaks, SAST, Trivy & Cosign signing',
      'HashiCorp Vault / AWS KMS secrets automation',
      'Identical staging & production GitOps environments',
    ],
    ctaLabel: 'Launch DevSecOps Setup',
    featured: true,
  },
  {
    id: 'managed-sre',
    badge: 'TRACK 03',
    duration: 'Monthly Retainer',
    title: 'Managed Platform Engineering & 24/7 SRE',
    description:
      'Dedicated DevOps/SRE engineers managing uptime, incident response, auto-scaling, backups, and compliance evidence collection.',
    deliverables: [
      '99.99% uptime SLO management & 24/7 Sev-1 response',
      'Continuous FinOps tuning & spot-instance orchestration',
      'Automated DR drills & RPO/RTO backup verification',
      'SOC 2 / ISO 27001 infrastructure evidence automation',
    ],
    ctaLabel: 'Engage SRE Pod',
    featured: false,
  },
];

const TOOLING_MATRIX_ROWS = [
  {
    category: 'Cloud & Bare-Metal',
    items: ['AWS', 'Google Cloud (GCP)', 'Azure', 'Cloudflare', 'Ubuntu / Debian Linux'],
  },
  {
    category: 'IaC & GitOps',
    items: ['Terraform', 'OpenTofu', 'Ansible', 'Helm', 'ArgoCD'],
  },
  {
    category: 'Containers & Orchestration',
    items: ['Docker', 'Kubernetes (EKS / GKE / K3s)', 'NGINX', 'Envoy'],
  },
  {
    category: 'Security & Secrets',
    items: ['HashiCorp Vault', 'AWS KMS', 'Trivy', 'SonarQube', 'Checkov', 'Cloudflare Zero-Trust'],
  },
  {
    category: 'Observability',
    items: ['Prometheus', 'Grafana', 'Loki', 'OpenTelemetry', 'Sentry'],
  },
];

const DEVOPS_CASE_STUDIES = [
  {
    id: 'hybrid-cloud-redis',
    badge: 'HIGH-TRAFFIC ANALYTICS PLATFORM',
    title: 'Architecting a Sub-100ms Hybrid Cloud & Redis Caching Layer',
    before: 'Monolithic cloud VMs stalled under 10x market-hour spikes while over-provisioned compute inflated monthly AWS bills.',
    architecture: 'Containerized Go/Python microservices on autoscaling Kubernetes with a clustered Redis read-through layer and Cloudflare edge caching.',
    metrics: [
      { value: '< 100ms', label: 'p95 API Latency' },
      { value: '10x', label: 'Traffic Spike Handled' },
      { value: '-44%', label: 'Compute Cost Saved' },
    ],
  },
  {
    id: 'soc2-gitops',
    badge: 'B2B SAAS ENTERPRISE',
    title: 'Replacing Manual Server Deploys with SOC 2-Ready GitOps Pipelines',
    before: 'Manual SSH/script deployments took 2 days per release, lacked IaC policy checks, and caused frequent staging-to-prod drift.',
    architecture: 'Modular Terraform + ArgoCD GitOps with Checkov IaC gates, Trivy CVE blocking, and automated canary rollbacks.',
    metrics: [
      { value: '12 Min', label: 'Release Cycle (from 2d)' },
      { value: '0', label: 'Failed Prod Deploys (12m)' },
      { value: 'SOC 2', label: 'Automated IaC Gates' },
    ],
  },
];

const GOVERNANCE_GUARANTEES = [
  {
    icon: GitBranch,
    title: 'No Vendor or Agency Lock-In',
    description:
      'Everything is delivered as clean, documented Terraform/Ansible code inside your own Git repositories—your team can take over anytime.',
  },
  {
    icon: KeyRound,
    title: 'Ephemeral, Audited Access',
    description:
      'All engineer access runs through short-lived RBAC/SSO sessions with full command audit logs and zero static credentials.',
  },
  {
    icon: RefreshCw,
    title: 'Automated Disaster Recovery Drills',
    description:
      'Tested RPO/RTO backup verification and failover simulations so recovery is never left to guesswork during an outage.',
  },
];

const DEVOPS_FAQS = [
  {
    id: 'migrate-off-managed',
    question:
      'Can you migrate us off expensive managed cloud services to cost-effective containerized Linux/Kubernetes setups?',
    answer:
      'Yes, including zero-downtime database replication cutovers, Terraform provisioning, and traffic shadowing so production stays online throughout.',
  },
  {
    id: 'existing-org',
    question: 'Do you work inside our existing AWS/GCP organization?',
    answer:
      'Yes, under strict IAM least-privilege roles, short-lived SSO sessions, and a bilateral mutual NDA executed before repository or cloud access.',
  },
  {
    id: 'secrets-handling',
    question: 'How do you handle secrets and API keys across staging and production?',
    answer:
      'Automated rotation via HashiCorp Vault or Cloud KMS (AWS KMS / GCP KMS) with zero .env files or plaintext credentials ever committed to repositories.',
  },
  {
    id: 'error-spike',
    question: 'What happens if a deployment causes an error spike?',
    answer:
      'Automated canary rollback reverts traffic within seconds based on Prometheus error-rate, latency, and pod health metrics.',
  },
];

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function CloudDevOps() {
  const [activeTab, setActiveTab] = useState<string>(DEVOPS_BLUEPRINTS[0].id);
  const [activeStageId, setActiveStageId] = useState<string>(PIPELINE_STAGES[0].id);

  // Section 5: Interactive Cloud Cost & ROI Estimator
  const [monthlySpend, setMonthlySpend] = useState<number>(5000);
  const [deployFreq, setDeployFreq] = useState<'weekly' | 'triweekly' | 'daily'>('weekly');

  // Section 9: FAQ
  const [openFaqId, setOpenFaqId] = useState<string>(DEVOPS_FAQS[0].id);

  const currentBlueprint =
    DEVOPS_BLUEPRINTS.find((bp) => bp.id === activeTab) ?? DEVOPS_BLUEPRINTS[0];
  const BlueprintIcon = currentBlueprint.icon;

  const activeStage =
    PIPELINE_STAGES.find((s) => s.id === activeStageId) ?? PIPELINE_STAGES[0];

  const annualFinOpsSavings = Math.round(monthlySpend * 12 * 0.35);
  const hoursRecoveredPerYear =
    deployFreq === 'daily' ? 620 : deployFreq === 'triweekly' ? 380 : 210;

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
              <span className="eyebrow-dot" style={{ background: '#8b5cf6' }} aria-hidden="true" />
              <span>ANORAYA CLOUD &amp; DEVSECOPS &bull; KUBERNETES, IAC &amp; SRE</span>
            </div>

            <h1 className="ai-hero-title">
              Resilient Cloud Platforms,{' '}
              <span style={{ color: '#8b5cf6' }}>GitOps &amp; Zero-Downtime CI/CD</span>
            </h1>

            <p className="ai-hero-subtitle">
              We build reproducible AWS, GCP, Azure, and bare-metal Linux infrastructure using
              Terraform, Kubernetes, and automated DevSecOps pipelines—delivering 99.99%
              availability and 25–45% lower cloud spend.
            </p>

            <div className="ai-hero-actions">
              <Link to="/contact?intent=strategy-call&division=cloud-devops" className="btn btn-primary">
                <span>Book a Cloud Architecture Review</span>
                <ArrowRight size={17} />
              </Link>
              <a href="#code-to-cloud" className="btn btn-outline">
                <span>Inspect DevSecOps Pipeline</span>
                <ChevronRight size={17} />
              </a>
            </div>

            <div className="ai-hero-kpis">
              {DEVOPS_KPIS.map((kpi) => (
                <div key={kpi.label} className="ai-kpi-item">
                  <span className="ai-kpi-val" style={{ color: '#a855f7' }}>{kpi.value}</span>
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
                <span className="ai-float-dot" style={{ background: '#8b5cf6' }} aria-hidden="true" />
                <span>GitOps Sync: Healthy</span>
              </div>

              <svg
                viewBox="0 0 420 350"
                className="ai-hero-svg"
                role="img"
                aria-label="Anoraya Cloud and Kubernetes cluster vector diagram"
              >
                <defs>
                  <linearGradient id="devopsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>

                <circle
                  cx="210"
                  cy="175"
                  r="118"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeOpacity="0.32"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                  className="ai-svg-orbit"
                />

                <line x1="210" y1="85" x2="105" y2="235" stroke="#8b5cf6" strokeWidth="1.75" className="ai-svg-dash" />
                <line x1="210" y1="85" x2="315" y2="235" stroke="#a855f7" strokeWidth="1.75" className="ai-svg-dash" />
                <line x1="105" y1="235" x2="315" y2="235" stroke="#c084fc" strokeWidth="1.75" className="ai-svg-dash" />

                <g className="ai-svg-pulse">
                  <rect x="155" y="55" width="110" height="44" rx="12" fill="url(#devopsGrad)" />
                  <text x="210" y="81" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="700">
                    CONTROL PLANE
                  </text>
                </g>

                {[
                  { x: 52, y: 215, label: 'AZ-1 PODS' },
                  { x: 262, y: 215, label: 'AZ-2 PODS' },
                ].map((az) => (
                  <g key={az.label}>
                    <rect
                      x={az.x}
                      y={az.y}
                      width="106"
                      height="44"
                      rx="12"
                      fill="#0b1120"
                      stroke="#8b5cf6"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                    />
                    <text
                      x={az.x + 53}
                      y={az.y + 26}
                      textAnchor="middle"
                      fill="#c084fc"
                      fontSize="11"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {az.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="ai-float-badge bottom-right">
                <span>Terraform &bull; K8s &bull; OTel</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE CLOUD & DEVSECOPS CAPABILITIES (4-CARD GRID) */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#8b5cf6' }}>
              <Terminal size={14} /> CORE CLOUD &amp; DEVSECOPS CAPABILITIES
            </span>
            <h2 className="section-title">Four Pillars of Operational Engineering</h2>
            <p className="section-subtitle">
              Cloud-agnostic architecture, shift-left supply chain security, Kubernetes progressive
              delivery, and measurable FinOps optimization.
            </p>
          </div>

          <div className="cap-grid-2">
            {DEVOPS_PILLARS.map(({ icon: Icon, title, summary, tech }, idx) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="sol-card sec-pillar-card div-spotlight-card accent-purple"
                onMouseMove={handleSpotlightMove}
              >
                <div className="sec-pillar-head">
                  <span
                    className="trust-pillar-icon"
                    style={{ color: '#a855f7', background: 'rgba(139,92,246,0.14)', flexShrink: 0 }}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p className="sec-pillar-summary">{summary}</p>
                  </div>
                </div>

                <div className="sec-pillar-tech-row">
                  {tech.map((t) => (
                    <span key={t} className="devops-tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE "CODE-TO-CLOUD" DEVSECOPS PIPELINE BLUEPRINT */}
      <section id="code-to-cloud" className="section">
        <div className="container">
          <div className="sol-card devops-pipeline-shell">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="mono-badge" style={{ color: '#8b5cf6' }}>
                <GitBranch size={14} /> INTERACTIVE &ldquo;CODE-TO-CLOUD&rdquo; PIPELINE
              </span>
              <h2 className="section-title">Automated Security &amp; Reliability Gates</h2>
              <p className="section-subtitle" style={{ margin: '0.4rem 0 0' }}>
                Click any stage in the horizontal pipeline to inspect the exact automated checks
                enforced from git push to live canary traffic.
              </p>
            </div>

            <div className="devops-pipeline-stages" role="tablist" aria-label="Code-to-Cloud Pipeline Stages">
              {PIPELINE_STAGES.map((st) => {
                const isActive = st.id === activeStage.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStageId(st.id)}
                    className={`devops-stage-btn${isActive ? ' active' : ''}`}
                  >
                    <span className="devops-stage-num">{st.stage}</span>
                    <span className="devops-stage-title">{st.title}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="devops-stage-detail"
                aria-live="polite"
              >
                <div>
                  <span className="devops-tech-chip">{activeStage.status}</span>
                  <h3 style={{ marginTop: '0.65rem', color: '#f8fafc' }}>{activeStage.title}</h3>
                  <p style={{ color: '#cbd5e1', lineHeight: 1.65, marginTop: '0.45rem' }}>
                    {activeStage.summary}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {activeStage.gates.map((gate) => (
                    <div
                      key={gate}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.7rem 0.95rem',
                        borderRadius: '0.75rem',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(139, 92, 246, 0.28)',
                        fontSize: '0.86rem',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        <CheckCircle2 size={15} style={{ color: '#34d399' }} />
                        <span>{gate}</span>
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#c084fc' }}>
                        {activeStage.metric}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WORKBENCH (K8S, TERRAFORM, SRE) */}
      <section id="devops-workbench" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#8b5cf6' }}>
              <GitBranch size={14} /> INFRASTRUCTURE PIPELINES
            </span>
            <h2 className="section-title">Cloud, IaC &amp; SRE Blueprints</h2>
          </div>

          <div className="ai-workbench-tabs" role="tablist" aria-label="DevOps Blueprints">
            {DEVOPS_BLUEPRINTS.map((bp) => (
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
                    style={{ background: 'rgba(139, 92, 246, 0.14)', color: '#8b5cf6' }}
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
                      <CheckCircle2 size={17} style={{ color: '#8b5cf6' }} />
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

              <div className="ai-pipeline-card" style={{ borderColor: 'rgba(139, 92, 246, 0.28)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#c084fc' }}>
                    {currentBlueprint.pipelineTitle}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#94a3b8' }}>
                    AUTOMATED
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
                        border: '1px solid rgba(168, 85, 247, 0.26)',
                      }}
                    >
                      <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                        0{idx + 1}. {st.name}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#c084fc' }}>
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

      {/* 4. PRODUCTIZED CLOUD & DEVOPS ENGAGEMENTS */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#8b5cf6' }}>
              PRODUCTIZED CLOUD &amp; DEVOPS ENGAGEMENTS
            </span>
            <h2 className="section-title">Predictable Timelines &amp; Clear Entry Points</h2>
          </div>

          <div className="sec-packages-grid">
            {DEVOPS_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="sol-card sec-package-card div-spotlight-card accent-purple"
                style={pkg.featured ? { borderColor: 'rgba(139, 92, 246, 0.5)' } : undefined}
                onMouseMove={handleSpotlightMove}
              >
                <div className="sec-package-top">
                  <span className="mono-badge" style={{ color: '#a855f7' }}>{pkg.badge}</span>
                  <span
                    className="sec-package-duration"
                    style={{ background: 'rgba(139, 92, 246, 0.14)', color: '#c084fc' }}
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
                  <div className="sec-pillar-section-label" style={{ color: '#a855f7' }}>
                    INCLUDED SCOPE
                  </div>
                  <ul className="sec-pillar-list">
                    {pkg.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} style={{ color: '#a855f7' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sec-package-cta">
                  <Link
                    to={`/contact?intent=strategy-call&division=cloud-devops&package=${pkg.id}`}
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

      {/* 5. INTERACTIVE CLOUD COST & ROI ESTIMATOR + LIVE GRAFANA PREVIEW */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#8b5cf6' }}>
              <Activity size={14} /> FINOPS ROI ESTIMATOR &amp; GRAFANA PREVIEW
            </span>
            <h2 className="section-title">Estimate Your Cloud Savings &amp; Cluster Health</h2>
          </div>

          <div className="devops-roi-grid">
            <div
              className="sol-card devops-calc-card div-spotlight-card accent-purple"
              onMouseMove={handleSpotlightMove}
            >
              <div className="devops-slider-row">
                <div className="devops-slider-head">
                  <label htmlFor="cloud-spend-range">Current Monthly Cloud Spend</label>
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#c084fc' }}>
                    ${monthlySpend.toLocaleString()}/mo
                  </span>
                </div>
                <input
                  id="cloud-spend-range"
                  type="range"
                  min={1000}
                  max={50000}
                  step={500}
                  value={monthlySpend}
                  onChange={(e) => setMonthlySpend(Number(e.target.value))}
                  className="devops-range-input"
                />
              </div>

              <div className="devops-slider-row">
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Deployment Frequency</span>
                <div className="saas-org-list">
                  {[
                    { id: 'weekly', label: 'Weekly / Manual' },
                    { id: 'triweekly', label: '2–3x / Week' },
                    { id: 'daily', label: 'Daily / Multi-Deploy' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDeployFreq(opt.id as 'weekly' | 'triweekly' | 'daily')}
                      className={`saas-org-pill${deployFreq === opt.id ? ' active' : ''}`}
                      style={deployFreq === opt.id ? { borderColor: '#8b5cf6', background: 'rgba(139,92,246,0.14)' } : undefined}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="devops-roi-results" aria-live="polite">
                <div className="devops-roi-metric">
                  <div className="devops-roi-metric-val">
                    ${annualFinOpsSavings.toLocaleString()}
                  </div>
                  <div className="devops-roi-metric-lbl">Est. Annual FinOps Savings (~35%)</div>
                </div>
                <div className="devops-roi-metric">
                  <div className="devops-roi-metric-val">{hoursRecoveredPerYear} hrs</div>
                  <div className="devops-roi-metric-lbl">Eng. Hours Recovered / Year</div>
                </div>
              </div>
            </div>

            {/* Live Grafana / Prometheus Cluster Health Dashboard Preview */}
            <div className="devops-grafana-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#c084fc' }}>
                  GRAFANA // PROD-EKS-CLUSTER-01
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#34d399' }}>
                  ● SLO HEALTHY (99.99%)
                </span>
              </div>

              <div className="devops-grafana-kpis">
                <div className="devops-grafana-tile">
                  <div className="devops-grafana-val">42ms</div>
                  <div className="devops-grafana-lbl">p95 Ingress Latency</div>
                </div>
                <div className="devops-grafana-tile">
                  <div className="devops-grafana-val" style={{ color: '#c084fc' }}>38%</div>
                  <div className="devops-grafana-lbl">Spot / Graviton Mix</div>
                </div>
                <div className="devops-grafana-tile">
                  <div className="devops-grafana-val">0.01%</div>
                  <div className="devops-grafana-lbl">Canary Error Rate</div>
                </div>
              </div>

              <svg
                viewBox="0 0 420 110"
                style={{ width: '100%', height: 'auto' }}
                role="img"
                aria-label="Prometheus and Grafana cluster latency and CPU telemetry chart"
              >
                <defs>
                  <linearGradient id="grafanaArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="30" x2="420" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <line x1="0" y1="70" x2="420" y2="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
                <path
                  d="M0,78 L45,70 L90,74 L135,55 L180,62 L225,44 L270,48 L315,36 L360,41 L420,32 L420,110 L0,110 Z"
                  fill="url(#grafanaArea)"
                />
                <path
                  d="M0,78 L45,70 L90,74 L135,55 L180,62 L225,44 L270,48 L315,36 L360,41 L420,32"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INFRASTRUCTURE & DEVSECOPS TOOLING MATRIX */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="mono-badge" style={{ color: '#8b5cf6' }}>
              TOOLING MATRIX
            </span>
            <h2 className="section-title">Infrastructure &amp; DevSecOps Tooling Matrix</h2>
          </div>

          <div className="saas-stack-rows">
            {TOOLING_MATRIX_ROWS.map((row) => (
              <div
                key={row.category}
                className="sol-card saas-stack-row div-spotlight-card accent-purple"
                onMouseMove={handleSpotlightMove}
              >
                <div className="saas-stack-row-label" style={{ color: '#c084fc' }}>
                  {row.category}
                </div>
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

      {/* 7. CLOUD & DEVSECOPS CASE STUDIES */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="mono-badge" style={{ color: '#8b5cf6' }}>
              OPERATIONAL CASE STUDIES
            </span>
            <h2 className="section-title">Before &rarr; Architecture &rarr; Impact</h2>
          </div>

          <div className="case-studies-grid">
            {DEVOPS_CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="sol-card case-card div-spotlight-card accent-purple"
                onMouseMove={handleSpotlightMove}
              >
                <span className="mono-badge" style={{ color: '#a855f7' }}>{cs.badge}</span>
                <h3>{cs.title}</h3>
                <div>
                  <div className="case-block-label">BEFORE</div>
                  <p>{cs.before}</p>
                </div>
                <div>
                  <div className="case-block-label">ARCHITECTURE</div>
                  <p>{cs.architecture}</p>
                </div>
                <div className="case-roi-row">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="case-roi-val" style={{ color: '#c084fc' }}>{m.value}</div>
                      <div className="case-roi-label">{m.label}</div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OPERATIONAL SLA & GOVERNANCE GUARANTEES */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#8b5cf6' }}>
              OPERATIONAL SLA &amp; GOVERNANCE
            </span>
            <h2 className="section-title">Zero Lock-In, Audited Access &amp; Verified Recovery</h2>
          </div>

          <div className="cap-grid-3">
            {GOVERNANCE_GUARANTEES.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="sol-card cap-card div-spotlight-card accent-purple"
                onMouseMove={handleSpotlightMove}
              >
                <span
                  className="trust-pillar-icon"
                  style={{ color: '#a855f7', background: 'rgba(139,92,246,0.14)' }}
                >
                  <Icon size={20} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TECHNICAL FAQ & FINAL CONVERSION BLOCK */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#8b5cf6' }}>TECHNICAL FAQ</span>
            <h2 className="section-title">Cloud, FinOps &amp; Pipeline Questions</h2>
          </div>

          <div className="sec-faq-list">
            {DEVOPS_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="sec-faq-item">
                  <button
                    type="button"
                    className="sec-faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={17}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && <div className="sec-faq-answer">{faq.answer}</div>}
                </div>
              );
            })}
          </div>

          <div className="sol-card sec-cta-box" style={{ borderColor: 'rgba(139, 92, 246, 0.35)' }}>
            <span className="mono-badge" style={{ color: '#a855f7' }}>
              <Lock size={13} /> CLOUD ARCHITECTURE REVIEW
            </span>
            <h3>Paying too much for cloud infrastructure or still deploying manually?</h3>
            <p className="section-subtitle" style={{ margin: 0 }}>
              Book a direct Cloud Architecture Review or request a tailored FinOps &amp; DevSecOps
              roadmap under mutual NDA.
            </p>
            <div className="sec-cta-actions">
              <Link
                to="/contact?intent=strategy-call&division=cloud-devops"
                className="btn btn-primary"
              >
                <span>Book a Cloud Architecture Review</span>
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/contact?intent=cloud-audit&division=cloud-devops"
                className="btn btn-outline"
              >
                <span>Request FinOps &amp; IaC Audit</span>
                <ChevronRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
