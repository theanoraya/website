import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DELIVERY_PROCESS } from '../data/siteData';
import './About.css';

const IMPACT_STATS = [
  { value: '10+', label: 'Enterprise Solution Suites' },
  { value: '99.9%', label: 'Production Uptime SLA' },
  { value: '3x', label: 'Faster Launch Timeline' },
  { value: 'IST & Global', label: 'US / UK / EU Overlap' },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="section">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <div className="pill-eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>ABOUT US</span>
              </div>
              <h1 className="section-title" style={{ marginTop: '1.25rem' }}>
                Engineering Reliable Systems for{' '}
                <span className="text-blue">India &amp; Global Markets</span>
              </h1>
              <p className="section-subtitle">
                Anoraya Technologies bridges Indian engineering excellence with global
                product standards—helping growing companies replace fragmented tools with
                unified, owned software platforms.
              </p>
              <div style={{ marginTop: '1.75rem' }}>
                <Link to="/contact" className="btn btn-primary">
                  <span>Talk to Us</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>

            <div className="sol-card about-quote-card">
              <p className="about-quote-text">
                &ldquo;Our mission is to build secure, intelligent software systems that
                give ambitious businesses full ownership, faster execution, and zero
                vendor lock-in.&rdquo;
              </p>
              <span className="about-quote-tag">Anoraya Engineering Philosophy</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Impact By The <span className="text-blue">Numbers</span>
            </h2>
          </div>

          <div className="stats-4-grid">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="sol-card stat-tile">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              How We <span className="text-blue">Deliver</span>
            </h2>
            <p className="section-subtitle">
              A structured 4-step workflow from discovery to cloud deployment.
            </p>
          </div>

          <div className="process-4-grid">
            {DELIVERY_PROCESS.map((item) => (
              <div key={item.step} className="sol-card process-tile">
                <span className="process-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
