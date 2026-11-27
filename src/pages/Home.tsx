import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Layers,
  Minus,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  CASE_STUDIES,
  DELIVERY_PROCESS,
  FAQS,
  HERO_SECTORS,
  INDUSTRIES_BENTO,
  SERVICES,
  TRUST_PARTNERS,
  WHY_CHOOSE_US,
} from '../data/siteData';
import ServiceIcon from '../components/ServiceIcon';
import './Home.css';

export default function Home() {
  const [sectorIdx, setSectorIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSectorIdx((prev) => (prev + 1) % HERO_SECTORS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="home-page">
      {/* 1. CENTERED HERO WITH ROTATING SECTOR CYCLER */}
      <section className="hero-section">
        <div className="container hero-centered">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-inner"
          >
            <div className="pill-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>INDIA-FIRST &bull; GLOBAL SOFTWARE ENGINEERING</span>
            </div>

            <h1 className="hero-title">
              Build Scalable Secure Software Solutions for
              <span className="hero-cycler-wrap" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={HERO_SECTORS[sectorIdx]}
                    className="hero-cycler-word"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35 }}
                  >
                    {HERO_SECTORS[sectorIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <p className="hero-subtitle">
              Intelligent enterprise systems, custom platforms, and AI automation that
              accelerate operations, reduce costs, and eliminate manual workloads.
            </p>

            <div className="hero-cta-row">
              <Link to="/contact" className="btn btn-primary">
                <span>Book Consultation</span>
              </Link>
              <Link to="/services" className="btn btn-outline">
                <span>Our Solutions</span>
                <ChevronRight size={17} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PARTNER / TRUST MARQUEE */}
      <section className="marquee-section" aria-label="Trusted capabilities and partners">
        <div className="marquee-fade-left" />
        <div className="marquee-fade-right" />
        <div className="marquee-track">
          {[...TRUST_PARTNERS, ...TRUST_PARTNERS].map((partner, idx) => (
            <div key={`${partner}-${idx}`} className="marquee-chip">
              {partner}
            </div>
          ))}
        </div>
      </section>

      {/* 3. SOLUTIONS 4x2 GRID */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Solutions Engineered for{' '}
              <span className="text-blue">Performance, Security &amp; Scale</span>
            </h2>
            <p className="section-subtitle">
              Ready-to-customize business suites and digital platforms tailored to your
              exact brand, workflows, and compliance needs.
            </p>
          </div>

          <div className="solutions-4col-grid">
            {SERVICES.slice(0, 8).map((service) => (
              <Link
                key={service.id}
                to={`/services?category=${encodeURIComponent(service.category)}`}
                className="sol-card solution-tile"
              >
                <div className="soft-icon-badge">
                  <ServiceIcon name={service.iconName} size={22} />
                </div>
                <h3>{service.shortTitle}</h3>
                <p>{service.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ASYMMETRIC INDUSTRIES BENTO GRID */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Industries <span className="text-blue">We Empower</span>
            </h2>
            <p className="section-subtitle">
              Domain-ready architectures deployed for high-growth Indian businesses and
              international teams.
            </p>
          </div>

          <div className="bento-12-grid">
            {INDUSTRIES_BENTO.map((item) => (
              <div
                key={item.num}
                className={`sol-card bento-card ${item.span === 'wide' ? 'span-6' : 'span-4'}`}
              >
                <div className="bento-top">
                  <div className="solid-icon-badge">
                    <Layers size={20} />
                  </div>
                  <span className="bento-num">{item.num}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED WORK (2-COL LARGE CARDS) */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Work That Delivers <span className="text-blue">Real Impact</span>
            </h2>
            <p className="section-subtitle">
              Measurable outcomes across healthcare, D2C commerce, EdTech, and global B2B
              operations.
            </p>
          </div>

          <div className="featured-work-grid">
            {CASE_STUDIES.slice(0, 2).map((study, idx) => (
              <article key={study.id} className="sol-card featured-work-card">
                <div className={`work-cover cover-${idx + 1}`}>
                  <span className="work-cover-pill">{study.industry}</span>
                  <div className="work-cover-metric">{study.impactMetric}</div>
                </div>
                <div className="featured-work-body">
                  <h3>{study.title}</h3>
                  <p>{study.summary}</p>
                  <Link to="/work" className="blue-arrow-link">
                    <span>View Case Study</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROVEN ENGINEERING WORKFLOW (4-COL WITH CORNER SWIRL) */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              A Proven <span className="text-blue">Engineering Workflow</span>
            </h2>
            <p className="section-subtitle">
              From discovery to cloud launch, every milestone is transparent and built for
              speed.
            </p>
          </div>

          <div className="workflow-4-grid">
            {DELIVERY_PROCESS.map((step) => (
              <div key={step.step} className="sol-card workflow-card">
                <div className="workflow-swirl" aria-hidden="true" />
                <span className="workflow-num">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US (5-CARD ASYMMETRIC BENTO) */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Why <span className="text-blue">Choose Us?</span>
            </h2>
            <p className="section-subtitle">
              Built to give Indian and global businesses enterprise software without
              enterprise bloat.
            </p>
          </div>

          <div className="bento-12-grid">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.num}
                className={`sol-card bento-card ${item.span === 'wide' ? 'span-6' : 'span-4'}`}
              >
                <div className="bento-top">
                  <div className="solid-icon-badge">
                    <ShieldCheck size={20} />
                  </div>
                  <span className="bento-num">{item.num}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PRE-FOOTER CONVERSION CTA */}
      <section className="section">
        <div className="container">
          <div className="prefooter-cta">
            <h2 className="section-title">
              Ready to Build Your Most{' '}
              <span className="text-blue">Intelligent Operations?</span>
            </h2>
            <p className="section-subtitle prefooter-sub">
              Free 30-minute discovery session. No commitment. Clear timeline and ROI
              projection in INR (₹) or USD ($).
            </p>
            <div className="hero-cta-row">
              <Link to="/contact" className="btn btn-primary">
                <span>Book a Free Consultation</span>
              </Link>
              <Link to="/services" className="btn btn-outline">
                <span>Explore Solutions</span>
                <ChevronRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. 2-COLUMN FAQ ACCORDION */}
      <section className="section">
        <div className="container faq-split-grid">
          <div className="faq-left">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Have a specific workflow or compliance requirement?{' '}
              <Link to="/contact" className="blue-inline-link">
                Contact our engineering team.
              </Link>
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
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
