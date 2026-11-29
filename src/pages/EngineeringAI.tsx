import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Terminal } from 'lucide-react';
import {
  CASE_STUDIES,
  ENGINEERING_ARCH_NODES,
  RAG_SANDBOX_CORPUS,
  TECH_STACK_MATRIX,
} from '../data/divisionsData';
import ArchitectureBlueprint from '../components/ArchitectureBlueprint';
import GlobalTrustAssurance from '../components/GlobalTrustAssurance';
import './DivisionPages.css';

export default function EngineeringAI() {
  const [selectedCorpusId, setSelectedCorpusId] = useState(RAG_SANDBOX_CORPUS[0].id);
  const activeCorpus =
    RAG_SANDBOX_CORPUS.find((c) => c.id === selectedCorpusId) ?? RAG_SANDBOX_CORPUS[0];
  const [customQuery, setCustomQuery] = useState(activeCorpus.samplePrompt);

  const engCases = CASE_STUDIES.filter((c) => c.division === 'engineering-ai');

  const handleCorpusSelect = (id: string) => {
    setSelectedCorpusId(id);
    const next = RAG_SANDBOX_CORPUS.find((c) => c.id === id);
    if (next) setCustomQuery(next.samplePrompt);
  };

  return (
    <div className="division-page">
      {/* HERO */}
      <section className="division-hero accent-cyan">
        <div className="container division-hero-inner">
          <span className="mono-badge">ANORAYA ENGINEERING &amp; AI &bull; CUSTOM SOFTWARE &amp; PRODUCTION AI</span>
          <h1>Production Software and Autonomous AI Systems Engineered for Real Workloads.</h1>
          <p className="division-hero-sub">
            We architect and ship custom web and mobile applications (Next.js, React, Flutter, Go,
            Python), deterministic RAG knowledge engines, and enterprise SaaS MVPs—built with clean
            codebases your internal team can own and extend.
          </p>
          <div className="division-hero-actions">
            <Link to="/contact?intent=strategy-call&division=engineering-ai" className="btn btn-primary">
              <span>Book an Architecture Review</span>
              <ArrowRight size={16} />
            </Link>
            <a href="#rag-sandbox" className="btn btn-outline">
              <Terminal size={16} />
              <span>Launch Live RAG Sandbox</span>
            </a>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="mono-badge">PRACTICE SCOPE</span>
            <h2 className="section-title">Full-Stack &amp; AI Engineering Capabilities</h2>
          </div>
          <div className="cap-grid-2">
            <article className="sol-card cap-card">
              <h3>Custom Web &amp; Mobile Applications</h3>
              <p>
                High-throughput interfaces and cross-platform apps built on Next.js, React, and
                Flutter, backed by Go and Python microservices with strict API contracts.
              </p>
            </article>
            <article className="sol-card cap-card">
              <h3>RAG Knowledge Systems</h3>
              <p>
                Hybrid semantic + keyword retrieval pipelines with document-level ACLs,
                deterministic source citations, and sub-200ms query latency.
              </p>
            </article>
            <article className="sol-card cap-card">
              <h3>Autonomous AI Agents</h3>
              <p>
                Tool-calling agents integrated with internal ERPs, CRMs, and ticketing systems—governed
                by strict JSON schema validation and human-in-the-loop approvals.
              </p>
            </article>
            <article className="sol-card cap-card">
              <h3>Enterprise SaaS MVPs</h3>
              <p>
                Multi-tenant architectures with RBAC, SSO/SAML, usage metering, and automated CI/CD
                pipelines shipped in 6–10 weeks.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* INTERACTIVE LIVE RAG DEMO SANDBOX */}
      <section id="rag-sandbox" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="mono-badge">INTERACTIVE SANDBOX</span>
            <h2 className="section-title">Enterprise RAG Document Q&amp;A &amp; Citation Engine</h2>
            <p className="section-subtitle">
              Select a redacted enterprise document corpus to inspect how Anoraya handles chunking,
              hybrid retrieval, grounding checks, and citation telemetry.
            </p>
          </div>

          <div className="sol-card sandbox-card">
            <div className="sandbox-grid">
              <div className="sandbox-corpus-list" role="tablist" aria-label="Document Corpus">
                {RAG_SANDBOX_CORPUS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === selectedCorpusId}
                    onClick={() => handleCorpusSelect(item.id)}
                    className={`sandbox-corpus-btn${item.id === selectedCorpusId ? ' active' : ''}`}
                  >
                    <strong>{item.label}</strong>
                    <small>{item.samplePrompt}</small>
                  </button>
                ))}
              </div>

              <div className="sandbox-output">
                <div className="sandbox-query-bar">
                  <input
                    type="text"
                    className="sandbox-input"
                    value={customQuery}
                    onChange={(e) => setCustomQuery(e.target.value)}
                    aria-label="RAG Sandbox Query"
                  />
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setCustomQuery(activeCorpus.samplePrompt)}
                  >
                    <Play size={15} />
                    <span>Run</span>
                  </button>
                </div>

                <p className="sandbox-response">{activeCorpus.response}</p>

                <div className="sandbox-citations">
                  {activeCorpus.citations.map((cite) => (
                    <span key={cite} className="sandbox-citation-pill">
                      {cite}
                    </span>
                  ))}
                </div>

                <div className="sandbox-telemetry">{activeCorpus.telemetry}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM ARCHITECTURE DIAGRAM */}
      <section className="section">
        <div className="container">
          <ArchitectureBlueprint
            accent="cyan"
            title="Reference Architecture: Data Ingestion to Guardrailed Delivery"
            subtitle="Inspect each layer of our production RAG and agentic orchestration stack."
            nodes={ENGINEERING_ARCH_NODES}
          />
        </div>
      </section>

      {/* TECH STACK MATRIX */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="mono-badge">CORE STACK</span>
            <h2 className="section-title">Production Technology Matrix</h2>
          </div>
          <div className="stack-matrix">
            {TECH_STACK_MATRIX.map((col) => (
              <div key={col.category} className="sol-card stack-col">
                <h3>{col.category}</h3>
                <ul>
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2 DETAILED CASE STUDIES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="mono-badge">VERIFIED OUTCOMES</span>
            <h2 className="section-title">Engineering &amp; AI Case Studies</h2>
          </div>
          <div className="case-studies-grid">
            {engCases.map((cs) => (
              <article key={cs.id} className="sol-card case-card">
                <span className="mono-badge">{cs.clientProfile}</span>
                <h3>{cs.title}</h3>
                <div>
                  <div className="case-block-label">PROBLEM</div>
                  <p>{cs.problem}</p>
                </div>
                <div>
                  <div className="case-block-label">ARCHITECTURE</div>
                  <p>{cs.architecture}</p>
                </div>
                <div className="case-roi-row">
                  {cs.roiMetrics.map((m) => (
                    <div key={m.label}>
                      <div className="case-roi-val">{m.value}</div>
                      <div className="case-roi-label">{m.label}</div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GlobalTrustAssurance />
    </div>
  );
}

