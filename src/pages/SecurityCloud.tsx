import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cloud,
  KeyRound,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import './AIStudio.css';
import './DivisionPages.css';

const SEC_KPIS = [
  { value: 'AES-256', label: 'Envelope Vault Encryption' },
  { value: 'CVSS v3.1', label: 'Manual + Automated VAPT' },
  { value: 'SOC2 / ISO', label: 'Audit-Ready Controls' },
];

const SEC_BLUEPRINTS = [
  {
    id: 'vault',
    label: 'Encrypted Secret & Doc Vaults',
    badge: 'Zero-Knowledge KMS Architecture',
    title: 'Hardware-Backed AES-256-GCM Vaults with Immutable Audit Trails',
    description:
      'Protect sensitive legal contracts, medical records, and production credentials with per-object Data Encryption Keys (DEKs) wrapped by 90-day rotating KMS/HSM master keys.',
    deliverables: [
      'Per-object AES-256-GCM envelope encryption via AWS KMS / HashiCorp Vault',
      'TLS 1.3 with Perfect Forward Secrecy & mTLS service-to-service auth',
      'Tamper-evident append-only audit logs streamed to SIEM',
      'Zero plaintext secrets in environment variables or CI logs',
    ],
    metrics: ['AES-256-GCM', '90-Day KMS Rotation', 'Immutable Audit'],
    pipelineTitle: 'vault-envelope-policy.tf',
    steps: [
      { name: 'mTLS + OIDC Identity Assertion', tag: 'Verified' },
      { name: 'STS Short-Lived IAM Token (15m)', tag: 'Least-Privilege' },
      { name: 'KMS GenerateDataKey + GCM Seal', tag: 'AES-256' },
      { name: 'CloudTrail & Falco Audit Commit', tag: 'Logged' },
    ],
    icon: Lock,
  },
  {
    id: 'vapt',
    label: 'VAPT & AppSec Audits',
    badge: 'OWASP & Cloud IAM Penetration Testing',
    title: 'Gray-Box & Black-Box Testing with Reproducible Remediation Diffs',
    description:
      'Our security engineers probe web apps, GraphQL/REST APIs, Kubernetes clusters, and AWS/GCP IAM policies—delivering CVSS v3.1 scored findings and exact code patches.',
    deliverables: [
      'Manual business-logic & IDOR/BOLA exploitation beyond automated scanners',
      'Cloud IAM privilege-escalation path analysis (AWS / GCP)',
      'Container & Kubernetes RBAC / pod-security posture review',
      'Complimentary re-test verification certificate after remediation',
    ],
    metrics: ['OWASP Top 10', 'CVSS v3.1', 'Free Re-Test'],
    pipelineTitle: 'vapt-verification-gate.yaml',
    steps: [
      { name: 'Attack Surface & API Enumeration', tag: 'Recon' },
      { name: 'Manual AuthZ & Business Logic Probe', tag: 'PoC Verified' },
      { name: 'CVSS v3.1 Scoring & Patch Diff', tag: 'Delivered' },
      { name: 'Regression Re-Test & Sign-Off', tag: 'Passed' },
    ],
    icon: ShieldAlert,
  },
  {
    id: 'compliance',
    label: 'SOC2 / ISO 27001 / GDPR',
    badge: 'Automated Compliance Readiness',
    title: 'Close Enterprise Procurement Security Questionnaires in Weeks',
    description:
      'We implement technical controls, VPC micro-segmentation, and automated evidence collection pipelines so you pass enterprise vendor security reviews without slowing shipping.',
    deliverables: [
      'Gap assessment & technical control remediation for SOC2 Type II & ISO 27001',
      'GDPR data residency, PII redaction & right-to-erasure workflows',
      'CIS-benchmark hardened Linux & EKS/GKE worker nodes',
      'Automated Vanta / Drata evidence connectors',
    ],
    metrics: ['SOC2 Type II', 'ISO 27001', 'GDPR Ready'],
    pipelineTitle: 'compliance-controls.json',
    steps: [
      { name: 'Control Gap & Asset Inventory', tag: 'Mapped' },
      { name: 'VPC Isolation & Encryption Hardening', tag: 'Enforced' },
      { name: 'SIEM Alerting & Incident Runbooks', tag: 'Active' },
      { name: 'Auditor Evidence Bundle Export', tag: 'Ready' },
    ],
    icon: ShieldCheck,
  },
];

const SEC_PILLARS = [
  {
    icon: Lock,
    title: 'Encrypted Vaults & Secure Portals',
    summary:
      'Custom client/document vaults and secret management platforms engineered with zero-knowledge envelope encryption.',
    deliverables: [
      'Custom client & document vaults with granular RBAC',
      'Hardware-backed secret management & key rotation',
      'End-to-end encryption (AES-256-GCM / TLS 1.3)',
      'Tamper-evident immutable audit logging',
    ],
    tech: ['AES-256-GCM', 'TLS 1.3', 'RBAC', 'AWS KMS / Vault'],
  },
  {
    icon: ShieldAlert,
    title: 'Offensive Security & VAPT',
    summary:
      'Manual + automated penetration testing across applications, APIs, and cloud infrastructure with exact patch guidance.',
    deliverables: [
      'Web app, mobile app, and REST/GraphQL API pentesting',
      'Source code security reviews & business-logic probing',
      'AWS/GCP IAM & cloud configuration audits',
      'Actionable remediation patches & free verification re-test',
    ],
    tech: ['OWASP Top 10', 'CVSS v3.1', 'SAST / DAST', 'PoC Reports'],
  },
  {
    icon: Cloud,
    title: 'Cloud Architecture & Migration',
    summary:
      'Resilient multi-region cloud and bare-metal Linux environments built for high availability and predictable FinOps.',
    deliverables: [
      'AWS, GCP, and bare-metal Linux infrastructure setup',
      'Docker & Kubernetes orchestration with zero-downtime deploys',
      'High-availability clustering & private VPC networking',
      'Cloud bill optimization (FinOps) & right-sizing',
    ],
    tech: ['AWS / GCP', 'Linux', 'Docker / K8s', 'Terraform IaC'],
  },
  {
    icon: Terminal,
    title: 'DevSecOps & 24/7 Hardening',
    summary:
      'Continuous perimeter protection, automated CI/CD security gates, and tested disaster recovery workflows.',
    deliverables: [
      'Automated CI/CD security gates (SBOM & container scans)',
      'Cloudflare Zero-Trust, WAF rulesets & DDoS mitigation',
      'Automated encrypted offsite backups',
      'Scheduled disaster recovery (DR) & failover drills',
    ],
    tech: ['Cloudflare WAF', 'Zero-Trust', 'Trivy / Falco', 'DR Drills'],
  },
];

const ZERO_TRUST_LAYERS = [
  {
    id: 'edge',
    layer: 'LAYER 01',
    title: 'Edge Layer',
    shortLabel: 'DNSSEC • WAF • DDoS',
    summary:
      'Blocks volumetric attacks, credential stuffing, and malformed payloads before traffic ever reaches your origin.',
    controls: [
      'DNSSEC cryptographic DNS integrity',
      'Cloudflare WAF managed & custom OWASP rulesets',
      'Adaptive rate limiting & bot mitigation',
      'L3/L4/L7 DDoS protection & TLS 1.3 termination',
    ],
    tech: ['DNSSEC', 'Cloudflare WAF', 'Rate Limiting', 'DDoS Mitigation'],
    enforcedControl:
      'Zero direct origin IP exposure; all ingress filtered through edge WAF with strict TLS 1.3 cipher suites.',
    y: 24,
  },
  {
    id: 'access',
    layer: 'LAYER 02',
    title: 'Access Layer',
    shortLabel: 'Identity Proxy • MFA • mTLS',
    summary:
      'Every human and service request is authenticated and authorized per-request with short-lived cryptographic tokens.',
    controls: [
      'Zero-Trust Identity-Aware Proxy (OIDC / SAML)',
      'Hardware-key / TOTP Multi-Factor Authentication (MFA)',
      'Short-lived JWTs (15m) & mutual TLS (mTLS) service certs',
      'Least-privilege RBAC & conditional device posture',
    ],
    tech: ['Zero-Trust Proxy', 'MFA', 'Short-Lived JWT', 'mTLS'],
    enforcedControl:
      'Zero static long-lived credentials; every session is continuously verified against identity and device posture.',
    y: 108,
  },
  {
    id: 'compute',
    layer: 'LAYER 03',
    title: 'Compute Layer',
    shortLabel: 'Isolated VPC • Rootless Docker',
    summary:
      'Workloads execute inside private VPC subnets with minimal attack surface and continuous image/runtime scanning.',
    controls: [
      'Isolated private VPC subnets with strict egress rules',
      'Rootless Docker containers & read-only root filesystems',
      'Automated CI/CD & runtime vulnerability scanning',
      'Seccomp/AppArmor profiles & non-privileged pods',
    ],
    tech: ['Isolated VPC', 'Rootless Docker', 'Trivy / SBOM', 'Falco'],
    enforcedControl:
      'Lateral movement blocked via micro-segmented security groups and automated CVE admission gates.',
    y: 192,
  },
  {
    id: 'vault',
    layer: 'LAYER 04',
    title: 'Data & Vault Layer',
    shortLabel: 'KMS Envelope • Immutable Backups',
    summary:
      'Sensitive documents, PII, and secrets are sealed with hardware-backed envelope encryption and protected by immutable backups.',
    controls: [
      'AES-256-GCM envelope encryption via KMS / HSM',
      'Isolated encrypted storage volumes & per-tenant keys',
      'Immutable offsite backups (WORM / Object Lock)',
      'Append-only SIEM audit trails for every decryption',
    ],
    tech: ['Envelope KMS', 'AES-256-GCM', 'Encrypted Volumes', 'Immutable Backups'],
    enforcedControl:
      '90-day automated KEK rotation with cryptographic erasure support and ransomware-proof offsite snapshots.',
    y: 276,
  },
];

const ENGAGEMENT_PACKAGES = [
  {
    id: 'posture-audit',
    badge: 'PACKAGE 01',
    duration: '1 Week',
    title: 'Rapid Cloud & Security Posture Audit',
    description:
      'Fast, high-signal assessment of your cloud footprint to uncover IAM risks, exposed surfaces, and wasted spend.',
    deliverables: [
      'Full review of AWS / GCP IAM permissions & trust policies',
      'Exposed ports, SSL/TLS, and Cloudflare WAF ruleset audit',
      'Cloud cost leak & FinOps right-sizing analysis',
      'Prioritized remediation roadmap & executive summary',
    ],
    ctaLabel: 'Book 1-Week Posture Audit',
    featured: false,
  },
  {
    id: 'full-vapt',
    badge: 'PACKAGE 02',
    duration: '2 Weeks',
    title: 'Full-Scope Application & API VAPT',
    description:
      'Deep manual and automated penetration testing designed to satisfy enterprise buyers, SOC2, and ISO 27001 auditors.',
    deliverables: [
      'Manual + automated testing aligned with OWASP Top 10',
      'CVSS v3.1 severity scoring & business-logic testing',
      'Reproducible PoC exploit documentation & patch guidance',
      '1 free verification re-test & sign-off certificate after patching',
    ],
    ctaLabel: 'Scope 2-Week VAPT',
    featured: true,
  },
  {
    id: 'vault-infra-build',
    badge: 'PACKAGE 03',
    duration: '3–6 Weeks',
    title: 'Custom Vault / Infrastructure Build',
    description:
      'Turnkey architecture and production deployment of an encrypted vault portal or hardened Kubernetes/Linux environment.',
    deliverables: [
      'End-to-end Terraform IaC & Zero-Trust VPC architecture',
      'Encrypted document/data vault or production K8s/Linux stack',
      'CI/CD security gates, WAF rules, and immutable backups',
      'Runbooks, team handover, and optional 24/7 SLA',
    ],
    ctaLabel: 'Plan Custom Build',
    featured: false,
  },
];

const TRUST_GUARANTEES = [
  {
    icon: KeyRound,
    title: 'Strict Least-Privilege Access',
    description:
      'We work inside your staging environments using ephemeral, audited credentials—never downloading production databases to local machines.',
  },
  {
    icon: Lock,
    title: '100% Credential & Key Sovereignty',
    description:
      'All KMS keys, root cloud accounts, and repositories stay strictly under your ownership.',
  },
  {
    icon: ShieldCheck,
    title: 'Bilateral NDA & Legal Compliance',
    description:
      'Signed mutual NDA before any architecture diagram or credentials are shared.',
  },
];

const SECURITY_FAQS = [
  {
    id: 'retest',
    question: 'Do you provide a re-test after our developers fix the VAPT findings?',
    answer:
      'Yes, 1 complimentary verification re-test is included after your team patches the reported findings, along with an updated sign-off certificate for enterprise buyers or auditors.',
  },
  {
    id: 'devops-collab',
    question: 'Can you work alongside our internal DevOps team?',
    answer:
      'Yes. Our security and cloud engineers embed directly in your Slack, Jira, and GitHub/GitLab repositories with 4+ hours of daily overlap across US, UK/EU, and MENA timezones.',
  },
  {
    id: 'on-prem',
    question: 'Do you build on-premise / self-hosted Linux infrastructure as well as AWS/GCP?',
    answer:
      'Yes. We architect and harden bare-metal Linux, on-premise data centers, and hybrid VPCs using Docker/Kubernetes, WireGuard/mTLS meshes, and encrypted storage volumes alongside AWS and GCP.',
  },
  {
    id: 'critical-vuln',
    question: 'What happens if a critical vulnerability is discovered mid-audit?',
    answer:
      'We trigger immediate out-of-band disclosure within 4 hours over an encrypted channel with a reproducible PoC and emergency mitigation steps—never holding critical risks until the final report.',
  },
];

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function SecurityCloud() {
  const [activeTab, setActiveTab] = useState<string>(SEC_BLUEPRINTS[0].id);
  const [activeLayerId, setActiveLayerId] = useState<string>(ZERO_TRUST_LAYERS[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(SECURITY_FAQS[0].id);
  const [showPgp, setShowPgp] = useState<boolean>(false);

  const currentBlueprint = SEC_BLUEPRINTS.find((bp) => bp.id === activeTab) ?? SEC_BLUEPRINTS[0];
  const BlueprintIcon = currentBlueprint.icon;
  const activeLayer =
    ZERO_TRUST_LAYERS.find((layer) => layer.id === activeLayerId) ?? ZERO_TRUST_LAYERS[0];

  return (
    <div className="ai-studio-page division-page">
      {/* 1. SPLIT HERO WITH ANIMATED ZERO-TRUST VECTOR */}
      <section className="ai-split-hero">
        <div className="container ai-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="ai-hero-copy"
          >
            <div className="pill-eyebrow">
              <span className="eyebrow-dot" style={{ background: '#10b981' }} aria-hidden="true" />
              <span>ANORAYA SECURITY &amp; CLOUD &bull; ZERO-TRUST &amp; APPSEC</span>
            </div>

            <h1 className="ai-hero-title">
              Hardened Cloud Infrastructure,{' '}
              <span style={{ color: '#10b981' }}>Encrypted Vaults &amp; VAPT</span>
            </h1>

            <p className="ai-hero-subtitle">
              We engineer zero-trust AWS and GCP environments, deploy AES-256-GCM encrypted secret
              and document vaults, execute manual + automated VAPT engagements, and prepare
              engineering organizations for SOC2, ISO 27001, and GDPR audits.
            </p>

            <div className="ai-hero-actions">
              <Link to="/contact?intent=strategy-call&division=security-cloud" className="btn btn-primary">
                <span>Schedule Security Scoping Call</span>
                <ArrowRight size={17} />
              </Link>
              <a href="#engagement-packages" className="btn btn-outline">
                <span>Explore Audit Packages</span>
                <ChevronRight size={17} />
              </a>
            </div>

            <div className="ai-hero-kpis">
              {SEC_KPIS.map((kpi) => (
                <div key={kpi.label} className="ai-kpi-item">
                  <span className="ai-kpi-val" style={{ color: '#10b981' }}>{kpi.value}</span>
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
                <span className="ai-float-dot" style={{ background: '#10b981' }} aria-hidden="true" />
                <span>Zero-Trust Enclave Active</span>
              </div>

              <svg
                viewBox="0 0 420 350"
                className="ai-hero-svg"
                role="img"
                aria-label="Anoraya zero-trust security vault vector diagram"
              >
                <defs>
                  <linearGradient id="secCoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                  <radialGradient id="secHaloGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="210" cy="175" r="135" fill="url(#secHaloGrad)" />

                <circle
                  cx="210"
                  cy="175"
                  r="116"
                  fill="none"
                  stroke="#10b981"
                  strokeOpacity="0.32"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                  className="ai-svg-orbit"
                />
                <circle
                  cx="210"
                  cy="175"
                  r="82"
                  fill="none"
                  stroke="#34d399"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                />

                {/* Animated mTLS data links */}
                <line x1="210" y1="175" x2="92" y2="92" stroke="#10b981" strokeWidth="1.75" className="ai-svg-dash" />
                <line x1="210" y1="175" x2="328" y2="92" stroke="#10b981" strokeWidth="1.75" className="ai-svg-dash" />
                <line x1="210" y1="175" x2="92" y2="258" stroke="#34d399" strokeWidth="1.75" className="ai-svg-dash" />
                <line x1="210" y1="175" x2="328" y2="258" stroke="#34d399" strokeWidth="1.75" className="ai-svg-dash" />

                {/* Central Vault Shield */}
                <g className="ai-svg-pulse">
                  <rect x="166" y="131" width="88" height="88" rx="22" fill="url(#secCoreGrad)" />
                  <path
                    d="M210 151 L232 160 V176 C232 190 222 201 210 206 C198 201 188 190 188 176 V160 L210 151 Z"
                    fill="#ffffff"
                    fillOpacity="0.92"
                  />
                  <circle cx="210" cy="176" r="6" fill="#059669" />
                </g>

                {/* Satellite Security Nodes */}
                {[
                  { x: 56, y: 68, label: 'TLS 1.3' },
                  { x: 292, y: 68, label: 'KMS / HSM' },
                  { x: 56, y: 244, label: 'IAM RBAC' },
                  { x: 292, y: 244, label: 'SIEM LOG' },
                ].map((node) => (
                  <g key={node.label}>
                    <rect
                      x={node.x}
                      y={node.y}
                      width="76"
                      height="36"
                      rx="10"
                      fill="#0b1120"
                      stroke="#10b981"
                      strokeOpacity="0.55"
                      strokeWidth="1.25"
                    />
                    <text
                      x={node.x + 38}
                      y={node.y + 22}
                      textAnchor="middle"
                      fill="#34d399"
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="ai-float-badge bottom-right">
                <span>AES-256-GCM &bull; Mutual NDA</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INTERACTIVE SECURITY WORKBENCH */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <div className="pill-eyebrow" style={{ marginBottom: '1rem' }}>
              <span className="eyebrow-dot" style={{ background: '#10b981' }} aria-hidden="true" />
              <span>SECURITY &amp; CLOUD BLUEPRINTS</span>
            </div>
            <h2 className="section-title">Inspect Our Security Engineering Workflows</h2>
            <p className="section-subtitle">
              Switch between encrypted vault architecture, gray-box VAPT methodology, and compliance
              automation pipelines.
            </p>
          </div>

          <div className="ai-tabs-row" role="tablist" aria-label="Security Blueprints">
            {SEC_BLUEPRINTS.map((bp) => (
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
                  <span className="ai-workbench-badge">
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
                      <CheckCircle2 size={17} />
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

              <div className="ai-pipeline-card">
                <div className="ai-pipeline-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#34d399' }}>
                    {currentBlueprint.pipelineTitle}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#94a3b8' }}>
                    ENFORCED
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
                        border: '1px solid rgba(52, 211, 153, 0.2)',
                      }}
                    >
                      <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                        0{idx + 1}. {st.name}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#34d399' }}>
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

      {/* 3. CORE SERVICE PILLARS (4-CARD TECHNICAL GRID) */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge">CORE SERVICE PILLARS</span>
            <h2 className="section-title">Security, Vaults, Cloud &amp; 24/7 Hardening</h2>
            <p className="section-subtitle">
              Scannable engineering pillars with concrete deliverables and production security
              standards.
            </p>
          </div>
          <div className="cap-grid-2">
            {SEC_PILLARS.map(({ icon: Icon, title, summary, deliverables, tech }) => (
              <article
                key={title}
                className="sol-card sec-pillar-card div-spotlight-card accent-emerald"
                onMouseMove={handleSpotlightMove}
              >
                <div className="sec-pillar-head">
                  <span
                    className="trust-pillar-icon"
                    style={{ color: '#10b981', background: 'rgba(16,185,129,0.12)', flexShrink: 0 }}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p className="sec-pillar-summary">{summary}</p>
                  </div>
                </div>

                <div>
                  <div className="sec-pillar-section-label">DELIVERABLES</div>
                  <ul className="sec-pillar-list">
                    {deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sec-pillar-tech-row" aria-label={`${title} technologies`}>
                  {tech.map((t) => (
                    <span key={t} className="sec-tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE "VAULT & ZERO-TRUST" REFERENCE ARCHITECTURE */}
      <section className="section">
        <div className="container">
          <div className="sol-card zt-arch-card">
            <div className="arch-header">
              <div>
                <span className="mono-badge">INTERACTIVE REFERENCE ARCHITECTURE</span>
                <h3>Vault &amp; Zero-Trust Security Perimeter</h3>
                <p>
                  Click any perimeter layer in the diagram to inspect how traffic, identity,
                  compute, and encrypted vault data are isolated end-to-end.
                </p>
              </div>
            </div>

            <div className="zt-arch-layout">
              <div className="zt-svg-wrap">
                <svg
                  viewBox="0 0 520 364"
                  className="zt-svg"
                  role="region"
                  aria-label="Interactive Vault and Zero-Trust Reference Architecture Diagram"
                >
                  <defs>
                    <linearGradient id="ztActiveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#064e3b" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#065f46" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  {/* Vertical trust-flow connectors */}
                  {[84, 168, 252].map((lineY) => (
                    <g key={lineY}>
                      <line
                        x1="260"
                        y1={lineY}
                        x2="260"
                        y2={lineY + 24}
                        stroke="#10b981"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <polygon
                        points={`255,${lineY + 19} 265,${lineY + 19} 260,${lineY + 26}`}
                        fill="#10b981"
                      />
                    </g>
                  ))}

                  {ZERO_TRUST_LAYERS.map((node) => {
                    const isActive = node.id === activeLayer.id;
                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isActive}
                        aria-label={`Inspect ${node.title}`}
                        className="zt-node-btn"
                        onClick={() => setActiveLayerId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveLayerId(node.id);
                          }
                        }}
                      >
                        <rect
                          x="24"
                          y={node.y}
                          width="472"
                          height="60"
                          rx="12"
                          className="zt-node-box"
                          fill={isActive ? 'url(#ztActiveGrad)' : '#0f172a'}
                          stroke={isActive ? '#34d399' : '#1e293b'}
                          strokeWidth={isActive ? '2' : '1.25'}
                        />
                        <text
                          x="44"
                          y={node.y + 24}
                          fill={isActive ? '#6ee7b7' : '#10b981'}
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          {node.layer}
                        </text>
                        <text
                          x="44"
                          y={node.y + 44}
                          fill="#f8fafc"
                          fontSize="14"
                          fontFamily="system-ui, sans-serif"
                          fontWeight="700"
                        >
                          {node.title}
                        </text>
                        <text
                          x="476"
                          y={node.y + 35}
                          textAnchor="end"
                          fill={isActive ? '#d1fae5' : '#94a3b8'}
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
                  <span className="arch-detail-stage">{activeLayer.layer} SPECIFICATION</span>
                  <h4 style={{ marginTop: '0.35rem' }}>{activeLayer.title}</h4>
                  <p style={{ marginTop: '0.5rem' }}>{activeLayer.summary}</p>
                </div>

                <ul className="sec-pillar-list">
                  {activeLayer.controls.map((ctrl) => (
                    <li key={ctrl}>
                      <CheckCircle2 size={15} />
                      <span>{ctrl}</span>
                    </li>
                  ))}
                </ul>

                <div className="arch-tech-pills">
                  {activeLayer.tech.map((t) => (
                    <span key={t} className="arch-tech-pill">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="zt-control-box">
                  <div className="zt-control-label">
                    <KeyRound size={14} />
                    <span>ENFORCED SECURITY CONTROL</span>
                  </div>
                  <p style={{ fontSize: '0.86rem', margin: 0 }}>{activeLayer.enforcedControl}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRODUCTIZED AUDIT & ENGAGEMENT PACKAGES */}
      <section id="engagement-packages" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge">CLEAR SCOPE &amp; TIMELINES</span>
            <h2 className="section-title">Productized Audit &amp; Engagement Packages</h2>
            <p className="section-subtitle">
              Fixed-timeline starting engagements with transparent deliverables—so engineering and
              procurement teams know exactly what ships.
            </p>
          </div>

          <div className="sec-packages-grid">
            {ENGAGEMENT_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className={`sol-card sec-package-card div-spotlight-card accent-emerald${
                  pkg.featured ? ' featured' : ''
                }`}
                onMouseMove={handleSpotlightMove}
              >
                <div className="sec-package-top">
                  <span className="mono-badge">{pkg.badge}</span>
                  <span className="sec-package-duration">{pkg.duration}</span>
                </div>

                <div>
                  <h3>{pkg.title}</h3>
                  <p className="sec-package-desc" style={{ marginTop: '0.45rem' }}>
                    {pkg.description}
                  </p>
                </div>

                <div>
                  <div className="sec-pillar-section-label">INCLUDED SCOPE</div>
                  <ul className="sec-pillar-list">
                    {pkg.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sec-package-cta">
                  <Link
                    to={`/contact?intent=strategy-call&division=security-cloud&package=${pkg.id}`}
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

      {/* 6. OPERATIONAL TRUST & DATA HANDLING GUARANTEES */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge">OPERATIONAL TRUST &amp; DATA HANDLING</span>
            <h2 className="section-title">Zero-Trust Governance Over Your Code &amp; Cloud</h2>
            <p className="section-subtitle">
              Built for CTOs and CISOs who require strict credential isolation, verifiable audit
              trails, and day-one legal protection.
            </p>
          </div>

          <div className="cap-grid-3">
            {TRUST_GUARANTEES.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="sol-card cap-card div-spotlight-card accent-emerald"
                onMouseMove={handleSpotlightMove}
              >
                <span
                  className="trust-pillar-icon"
                  style={{ color: '#10b981', background: 'rgba(16,185,129,0.12)' }}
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

      {/* 7. TECHNICAL FAQ & FINAL CONVERSION BLOCK */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge">TECHNICAL FAQ</span>
            <h2 className="section-title">Security Engagement &amp; Delivery Answers</h2>
          </div>

          <div className="sec-faq-list">
            {SECURITY_FAQS.map((faq) => {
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

          <div className="sol-card sec-cta-box">
            <span className="mono-badge">ENCRYPTED SCOPING &amp; BOOKING</span>
            <h3>Ready to stress-test your infrastructure or scope a secure vault?</h3>
            <p className="section-subtitle" style={{ margin: 0 }}>
              Book a direct technical scoping call or initiate an encrypted intake under Mutual NDA.
            </p>
            <div className="sec-cta-actions">
              <Link
                to="/contact?intent=strategy-call&division=security-cloud"
                className="btn btn-primary"
              >
                <span>Book Direct Calendar Call</span>
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/contact?intent=security-audit&division=security-cloud"
                className="btn btn-outline"
              >
                <Lock size={16} />
                <span>Secure Intake Form</span>
              </Link>
              <button
                type="button"
                className="btn btn-outline"
                aria-expanded={showPgp}
                onClick={() => setShowPgp((prev) => !prev)}
              >
                <KeyRound size={16} />
                <span>{showPgp ? 'Hide PGP Key Details' : 'Encrypted Contact (PGP)'}</span>
              </button>
            </div>

            {showPgp && (
              <div className="sec-pgp-panel" role="region" aria-label="PGP encrypted contact details">
                <div>SECURITY DESK: security@theanoraya.com</div>
                <div style={{ marginTop: '0.35rem', color: '#e2e8f0' }}>
                  PGP FINGERPRINT: 4A9F 2C18 E7B0 91D4 6F32  8C10 A5E4 77B2 19D8 C04E
                </div>
                <div style={{ marginTop: '0.35rem', color: '#94a3b8' }}>
                  Mutual NDA executed prior to sharing architecture diagrams or staging credentials.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
