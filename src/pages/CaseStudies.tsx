import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/divisionsData';
import './DivisionPages.css';

type FilterDivision = 'all' | 'engineering-ai' | 'security-cloud' | 'growth';

const FILTER_LABELS: { id: FilterDivision; label: string }[] = [
  { id: 'all', label: 'All Divisions' },
  { id: 'engineering-ai', label: 'Engineering & AI' },
  { id: 'security-cloud', label: 'Security & Cloud' },
  { id: 'growth', label: 'Anoraya Growth' },
];

export default function CaseStudies() {
  const [filter, setFilter] = useState<FilterDivision>('all');

  const visibleCases =
    filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.division === filter);

  return (
    <div className="division-page">
      <section className="division-hero">
        <div className="container division-hero-inner">
          <span className="mono-badge">ANORAYA GROUP &bull; VERIFIED DEPLOYMENTS</span>
          <h1>Enterprise Case Studies Across Engineering, Security &amp; Growth.</h1>
          <p className="division-hero-sub">
            Filter client engagements by practice division to inspect the problem statement,
            deployed system architecture, and measurable ROI.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter case studies by division">
            {FILTER_LABELS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`filter-pill${filter === item.id ? ' active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="case-studies-grid">
            {visibleCases.map((cs) => (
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

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link to="/contact?intent=strategy-call" className="btn btn-primary">
              <span>Discuss a Similar Architecture</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

