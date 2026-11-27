import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';
import './Work.css';

const INDUSTRIES = [
  'All',
  'Healthcare',
  'E-Commerce',
  'EdTech',
  'Financial Services',
  'Manufacturing',
  'B2B SaaS',
];

export default function Work() {
  const [selectedIndustry, setSelectedIndustry] = useState('All');

  const filtered =
    selectedIndustry === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.industry === selectedIndustry);

  return (
    <div className="work-page section">
      <div className="container">
        <div className="section-header center">
          <div className="pill-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>CASE STUDIES</span>
          </div>
          <h1 className="section-title" style={{ marginTop: '1.25rem' }}>
            Work That Delivers <span className="text-blue">Real Impact</span>
          </h1>
          <p className="section-subtitle">
            See how Indian enterprises and global businesses use Anoraya platforms to
            modernize operations and scale revenue.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter case studies by industry">
          {INDUSTRIES.map((industry) => (
            <button
              key={industry}
              type="button"
              role="tab"
              aria-selected={selectedIndustry === industry}
              className={`filter-pill ${selectedIndustry === industry ? 'active' : ''}`}
              onClick={() => setSelectedIndustry(industry)}
            >
              {industry}
            </button>
          ))}
        </div>

        <div className="work-grid">
          {filtered.map((study) => (
            <article key={study.id} className="sol-card work-card">
              <div className="work-card-top">
                <span className="work-industry">{study.industry}</span>
                <span className="work-region">
                  <MapPin size={13} /> {study.region}
                </span>
              </div>

              <h2>{study.title}</h2>
              <p className="work-client">Client: {study.client}</p>

              <div className="work-impact-box">
                <span>Key Outcome</span>
                <strong>{study.impactMetric}</strong>
              </div>

              <p className="work-summary">{study.summary}</p>

              <ul className="work-outcomes">
                {study.outcomes.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="case-tags">
                {study.stack.map((tech) => (
                  <span key={tech} className="stack-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="work-cta">
          <Link to="/contact" className="btn btn-primary">
            <span>Build a Similar Solution</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}
