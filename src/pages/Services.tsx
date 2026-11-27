import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { SERVICES, type ServiceCategory } from '../data/siteData';
import ServiceIcon from '../components/ServiceIcon';
import './Services.css';

const CATEGORIES: ServiceCategory[] = [
  'All',
  'AI & Automation',
  'Custom Development',
  'Marketing & Growth',
  'Cybersecurity',
  'Cloud & Infrastructure',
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

  return (
    <div className="services-page section">
      <div className="container">
        <div className="section-header center">
          <div className="pill-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>ENGINEERING &amp; GROWTH SERVICES</span>
          </div>
          <h1 className="section-title" style={{ marginTop: '1.25rem' }}>
            Our <span className="text-blue">Services</span>
          </h1>
          <p className="section-subtitle">
            AI agents, custom software development, social media marketing automation, and
            cloud infrastructure built for measurable ROI.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Service categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="products-3col-grid">
          {filtered.map((service) => (
            <article key={service.id} className="sol-card product-tile">
              <div className="product-tile-top">
                <div className="soft-icon-badge">
                  <ServiceIcon name={service.iconName} size={22} />
                </div>
                <span className="product-timeline">
                  <Clock size={13} /> {service.timeline}
                </span>
              </div>

              <h2>{service.title}</h2>
              <p className="product-desc">{service.description}</p>

              <ul className="product-checks">
                {service.features.slice(0, 3).map((feat) => (
                  <li key={feat}>
                    <CheckCircle2 size={16} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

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
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
