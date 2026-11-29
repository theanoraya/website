import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  ChevronRight,
  Code2,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  DELIVERY_PROCESS,
  FAQS,
  HERO_SECTORS,
  INDUSTRIES_BENTO,
  PRODUCTS,
  SERVICES,
  // TRUST_PARTNERS,
  WHY_CHOOSE_US,
} from '../data/siteData';
import ServiceIcon from '../components/ServiceIcon';
import { ProductVectorArt } from '../components/VectorIllustrations';
import './Home.css';

const INDUSTRY_ICON_MAP = {
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  Factory,
  Briefcase,
  Landmark,
  Cpu,
} as const;

const WHY_CHOOSE_ICON_MAP = {
  Globe,
  Zap,
  Code2,
  TrendingUp,
  ShieldCheck,
} as const;

const HERO_TITLE_WORDS = ['Build', 'Scalable', 'Secure', 'Software', 'Solutions', 'for'];

export default function Home() {
  const [sectorIdx, setSectorIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [isTitleHovered, setIsTitleHovered] = useState(false);
  const heroSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isTitleHovered) return;
    const timer = window.setInterval(() => {
      setSectorIdx((prev) => (prev + 1) % HERO_SECTORS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isTitleHovered]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroSectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--hero-mx', `${x}px`);
    el.style.setProperty('--hero-my', `${y}px`);
  };

  return (
    <div className="home-page">
      {/* 1. CENTERED HERO WITH ROTATING SECTOR CYCLER */}
      <section
        ref={heroSectionRef}
        className={`hero-section${isHeroHovered ? ' is-hovered' : ''}`}
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
        onMouseMove={handleHeroMouseMove}
      >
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

            <h1
              className="hero-title"
              onMouseEnter={() => setIsTitleHovered(true)}
              onMouseLeave={() => setIsTitleHovered(false)}
            >
              {HERO_TITLE_WORDS.map((word, idx) => (
                <span key={word}>
                  <motion.span
                    className="hero-title-word"
                    whileHover={{ y: -4, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  >
                    {word}
                  </motion.span>
                  {idx < HERO_TITLE_WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
              <span className="hero-cycler-wrap" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={HERO_SECTORS[sectorIdx]}
                    className="hero-cycler-word"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    whileHover={{ y: -4, scale: 1.05 }}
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
              <Link to="/products" className="btn btn-primary">
                <span>Explore Products</span>
              </Link>
              <Link to="/services" className="btn btn-outline">
                <span>Our Services</span>
                <ChevronRight size={17} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PARTNER / TRUST MARQUEE */}
      {/* <section className="marquee-section" aria-label="Trusted capabilities and partners">
        <div className="marquee-fade-left" />
        <div className="marquee-fade-right" />
        <div className="marquee-track">
          {[...TRUST_PARTNERS, ...TRUST_PARTNERS].map((partner, idx) => (
            <div key={`${partner}-${idx}`} className="marquee-chip">
              {partner}
            </div>
          ))}
        </div>
      </section> */}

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
            {INDUSTRIES_BENTO.map((item) => {
              const IndustryIcon = INDUSTRY_ICON_MAP[item.iconName];
              return (
                <div
                  key={item.num}
                  className={`sol-card bento-card ${item.span === 'wide' ? 'span-6' : 'span-4'}`}
                >
                  <div className="bento-top">
                    <div className="solid-icon-badge">
                      <IndustryIcon size={20} />
                    </div>
                    <span className="bento-num">{item.num}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED ENTERPRISE SOFTWARE PRODUCTS (2-COL LARGE CARDS) */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Our Enterprise <span className="text-blue">Software Solutions</span>
            </h2>
            <p className="section-subtitle">
              Scalable, cloud-ready enterprise platforms tailored to your organization,
              hosted securely with zero per-seat vendor lock-in.
            </p>
          </div>

          <div className="featured-work-grid">
            {PRODUCTS.slice(0, 4).map((product, idx) => (
              <motion.article
                key={product.id}
                className="sol-card featured-work-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className={`work-cover cover-${(idx % 2) + 1}`}>
                  <div className="work-cover-glow" aria-hidden="true" />
                  <ProductVectorArt productId={product.id} variant="cover" />
                  <span className="work-cover-pill">{product.category}</span>
                  <div className="work-cover-metric">{product.replaces}</div>
                </div>
                <div className="featured-work-body">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <Link
                    to={`/products?category=${encodeURIComponent(product.category)}`}
                    className="blue-arrow-link"
                  >
                    <span>Explore {product.name}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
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
            {WHY_CHOOSE_US.map((item) => {
              const WhyIcon = WHY_CHOOSE_ICON_MAP[item.iconName];
              return (
                <div
                  key={item.num}
                  className={`sol-card bento-card ${item.span === 'wide' ? 'span-6' : 'span-4'}`}
                >
                  <div className="bento-top">
                    <div className="solid-icon-badge">
                      <WhyIcon size={20} />
                    </div>
                    <span className="bento-num">{item.num}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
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
              Free 30-minute discovery session. No commitment. Clear timeline.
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
