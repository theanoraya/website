import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cpu,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { DELIVERY_PROCESS, SERVICES, type ServiceCategory } from '../data/siteData';
import ServiceIcon from '../components/ServiceIcon';
import { ServicesHeroVector, ServiceVectorArt } from '../components/VectorIllustrations';
import './Services.css';

const CATEGORIES: ServiceCategory[] = [
  'All',
  'AI & Automation',
  'Custom Development',
  'Marketing & Growth',
  'Cybersecurity',
  'Cloud & Infrastructure',
];

const ENGAGEMENT_MODELS = [
  {
    icon: Rocket,
    title: 'Rapid Launch Sprints',
    desc: 'Fixed-scope 2–5 week delivery for AI agents, branded platforms, and conversion funnels.',
  },
  {
    icon: Cpu,
    title: 'Dedicated Engineering Pods',
    desc: 'Senior full-stack, AI, and DevOps engineers embedded directly into your product roadmap.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & SLA Retainers',
    desc: 'Continuous VAPT audits, SIEM monitoring, and 99.9% uptime cloud management.',
  },
];

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCat = searchParams.get('category') as ServiceCategory | null;
  const activeCategory: ServiceCategory =
    paramCat && CATEGORIES.includes(paramCat) ? paramCat : 'All';

  const handleCategoryChange = (cat: ServiceCategory) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const getCategoryCount = (cat: ServiceCategory) =>
    cat === 'All' ? SERVICES.length : SERVICES.filter((s) => s.category === cat).length;

  return (
    <div className="services-page">
      {/* 1. ASYMMETRIC HERO WITH ANIMATED ENGINEERING PIPELINE VECTOR */}
      <section className="catalog-hero section">
        <div className="container catalog-hero-grid">
          <motion.div
            className="catalog-hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="pill-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>ENGINEERING &amp; GROWTH SERVICES</span>
            </div>
            <h1 className="catalog-hero-title">
              Our <span className="text-blue">Services</span>
            </h1>
            <p className="catalog-hero-subtitle">
              AI agents, custom software development, social media marketing automation, and
              cloud infrastructure built for measurable ROI.
            </p>

            <div className="catalog-kpi-row">
              <div className="catalog-kpi">
                <strong>99.9%</strong>
                <span>Platform Uptime SLA</span>
              </div>
              <div className="catalog-kpi">
                <strong>3x</strong>
                <span>Faster Launch Cycle</span>
              </div>
              <div className="catalog-kpi">
                <strong>100%</strong>
                <span>Source Ownership</span>
              </div>
            </div>

            <div className="catalog-hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Request Custom Proposal</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/products" className="btn btn-outline">
                <span>View Software Suites</span>
                <ChevronRight size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="catalog-hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ServicesHeroVector />
          </motion.div>
        </div>
      </section>

      {/* 2. ENGAGEMENT MODELS STRIP */}
      <section className="catalog-pillars-section">
        <div className="container catalog-pillars-grid">
          {ENGAGEMENT_MODELS.map((model, idx) => {
            const Icon = model.icon;
            return (
              <motion.div
                key={model.title}
                className="sol-card catalog-pillar-card"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
              >
                <div className="pillar-icon-badge">
                  <Icon size={19} />
                </div>
                <div>
                  <h2>{model.title}</h2>
                  <p>{model.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. FILTERABLE SERVICES GRID WITH VECTOR ART & DELIVERABLES */}
      <section className="section catalog-grid-section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              End-to-End <span className="text-blue">Capabilities</span>
            </h2>
            <p className="section-subtitle">
              Choose a specialized practice area to review deliverables, timelines, and
              target outcomes.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Service categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-label={category}
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                <span>{category}</span>
                <span className="filter-count" aria-hidden="true">
                  {getCategoryCount(category)}
                </span>
              </button>
            ))}
          </div>

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="products-3col-grid"
          >
            {filtered.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.24) }}
                className="sol-card product-tile service-tile"
              >
                  <div className="product-card-visual">
                    <div className="product-visual-top">
                      <span className="product-cat-badge">{service.category}</span>
                      <span className="product-timeline">
                        <Clock size={12} /> {service.timeline}
                      </span>
                    </div>
                    <ServiceVectorArt serviceId={service.id} iconName={service.iconName} />
                  </div>

                  <div className="product-card-body">
                    <div className="product-title-row">
                      <div className="soft-icon-badge product-mini-icon">
                        <ServiceIcon name={service.iconName} size={18} />
                      </div>
                      <h3>{service.title}</h3>
                    </div>

                    <p className="product-desc">{service.description}</p>

                    <ul className="product-checks">
                      {service.features.slice(0, 3).map((feat) => (
                        <li key={feat}>
                          <CheckCircle2 size={16} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="service-deliverables">
                      {service.deliverables.map((deliv) => (
                        <span key={deliv} className="deliverable-chip">
                          {deliv}
                        </span>
                      ))}
                    </div>

                    <div className="product-tile-footer">
                      <span className="product-ideal">{service.idealFor}</span>
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="btn btn-primary product-btn"
                      >
                        <span>Request Proposal</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. DELIVERY METHODOLOGY TIMELINE */}
      <section className="section service-process-section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              How We <span className="text-blue">Deliver</span>
            </h2>
            <p className="section-subtitle">
              Transparent milestones from technical discovery to production launch and SLA
              support.
            </p>
          </div>

          <div className="service-process-grid">
            {DELIVERY_PROCESS.map((step, idx) => (
              <motion.div
                key={step.step}
                className="sol-card service-process-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <span className="service-step-num">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
