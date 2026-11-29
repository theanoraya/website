import { CheckCircle2, Clock, FileCheck2, Lock } from 'lucide-react';
import { GLOBAL_OFFSHORING_PILLARS } from '../data/divisionsData';
import './DivisionComponents.css';

const ICONS = [Lock, Clock, FileCheck2];

export default function GlobalTrustAssurance() {
  return (
    <section className="section trust-assurance-section" aria-labelledby="trust-assurance-heading">
      <div className="container">
        <div className="section-header center">
          <div className="pill-eyebrow" style={{ marginBottom: '1rem' }}>
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>GLOBAL OFFSHORING &amp; GOVERNANCE</span>
          </div>
          <h2 id="trust-assurance-heading" className="section-title">
            Engineered for Cross-Border Trust. Zero Offshoring Friction.
          </h2>
          <p className="section-subtitle">
            Working with an India-headquartered technology group should feel indistinguishable from an
            in-house senior team—backed by enforceable contracts and Day-1 IP sovereignty.
          </p>
        </div>

        <div className="trust-pillars-grid">
          {GLOBAL_OFFSHORING_PILLARS.map((pillar, index) => {
            const Icon = ICONS[index] ?? CheckCircle2;
            return (
              <article key={pillar.code} className="sol-card trust-pillar-card">
                <div className="trust-pillar-top">
                  <span className="mono-badge">{pillar.code}</span>
                  <span className="trust-pillar-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

