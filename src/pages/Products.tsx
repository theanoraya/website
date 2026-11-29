import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cloud,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, type ProductCategory } from '../data/siteData';
import ServiceIcon from '../components/ServiceIcon';
import { ProductsHeroVector, ProductVectorArt } from '../components/VectorIllustrations';
import './Products.css';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Business & Ops',
  'Customer & Growth',
  'AI & Automation',
  'Cybersecurity',
  'Industry Suites',
];

const PRODUCT_PILLARS = [
  {
    icon: Cloud,
    title: 'Your Cloud, Your Domain',
    desc: 'Deployed on your AWS, Hetzner, or DigitalOcean account with custom SSL and zero vendor lock-in.',
  },
  {
    icon: Layers,
    title: 'Zero Per-Seat SaaS Tax',
    desc: 'Scale from 10 to 10,000+ users without escalating monthly per-user licensing fees.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security Built-In',
    desc: 'RBAC, SSO, automated encrypted backups, and DPDP / GDPR-ready data isolation.',
  },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCat = searchParams.get('category') as ProductCategory | null;
  const activeCategory: ProductCategory =
    paramCat && CATEGORIES.includes(paramCat) ? paramCat : 'All';

  const handleCategoryChange = (cat: ProductCategory) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  const getCategoryCount = (cat: ProductCategory) =>
    cat === 'All' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat).length;

  return (
    <div className="products-page">
      {/* 1. ASYMMETRIC HERO WITH ANIMATED VECTOR SHOWCASE */}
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
              <span>ENTERPRISE SOFTWARE PRODUCTS</span>
            </div>
            <h1 className="catalog-hero-title">
              Enterprise Software. <span className="text-blue">Built to Scale.</span>
            </h1>
            <p className="catalog-hero-subtitle">
              Production-ready enterprise platforms deployed on your cloud, tailored to your
              organization, and built for Indian and global operations.
            </p>

            <div className="catalog-kpi-row">
              <div className="catalog-kpi">
                <strong>15+</strong>
                <span>Enterprise Suites</span>
              </div>
              <div className="catalog-kpi">
                <strong>0%</strong>
                <span>Per-Seat Tax</span>
              </div>
              <div className="catalog-kpi">
                <strong>1–4 Wks</strong>
                <span>Cloud Launch</span>
              </div>
            </div>

            <div className="catalog-hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Book Architecture Demo</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                <span>Explore Services</span>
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
            <ProductsHeroVector />
          </motion.div>
        </div>
      </section>

      {/* 2. OWNERSHIP PILLARS STRIP */}
      <section className="catalog-pillars-section">
        <div className="container catalog-pillars-grid">
          {PRODUCT_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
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
                  <h2>{pillar.title}</h2>
                  <p>{pillar.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. FILTERABLE PRODUCT CATALOG WITH VECTOR VISUALS */}
      <section className="section catalog-grid-section">
        <div className="container">
          <div className="section-header center">
            <h2 className="section-title">
              Explore Our <span className="text-blue">Software Suites</span>
            </h2>
            <p className="section-subtitle">
              Filter by operational domain to inspect deployment timelines, replaced legacy
              tools, and core capabilities.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Product categories">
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
            {filtered.map((product, idx) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.24) }}
                className="sol-card product-tile"
              >
                  {/* Visual Vector Banner */}
                  <div className="product-card-visual">
                    <div className="product-visual-top">
                      <span className="product-cat-badge">{product.category}</span>
                      <span className="product-timeline">
                        <Clock size={12} /> {product.deploymentTime}
                      </span>
                    </div>
                    <ProductVectorArt productId={product.id} variant="card" />
                  </div>

                  <div className="product-card-body">
                    <div className="product-title-row">
                      <div className="soft-icon-badge product-mini-icon">
                        <ServiceIcon name={product.iconName} size={18} />
                      </div>
                      <h3>{product.name}</h3>
                    </div>

                    <div className="product-replaces-pill">
                      <Sparkles size={12} />
                      <span>{product.replaces}</span>
                    </div>

                    <p className="product-desc">{product.description}</p>

                    <ul className="product-checks">
                      {product.highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="product-tile-footer">
                      <div className="product-meta-row">
                        <span className="product-pricing-tag">{product.pricingModel}</span>
                        <span className="product-ideal">{product.idealFor}</span>
                      </div>
                      <Link
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="btn btn-primary product-btn"
                      >
                        <span>Deploy Under Your Brand</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. BOTTOM CONVERSION BANNER */}
      <section className="section catalog-cta-section">
        <div className="container">
          <div className="sol-card catalog-cta-banner">
            <div>
              <h2>Need a Custom Module or Multi-Suite Bundle?</h2>
              <p>
                Combine ERP, CRM, AI Workspace, and Cybersecurity into a unified private
                cloud deployment tailored to your team.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              <span>Talk to Solution Architect</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
