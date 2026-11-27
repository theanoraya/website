import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { PRODUCTS, type ProductCategory } from '../data/siteData';
import ServiceIcon from '../components/ServiceIcon';
import './Products.css';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Business & Ops',
  'Customer & Growth',
  'AI & Automation',
  'Cybersecurity',
  'Industry Suites',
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

  return (
    <div className="products-page section">
      <div className="container">
        <div className="section-header center">
          <div className="pill-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>ENTERPRISE SOFTWARE PRODUCTS</span>
          </div>
          <h1 className="section-title" style={{ marginTop: '1.25rem' }}>
            Enterprise Software. <span className="text-blue">Built to Scale.</span>
          </h1>
          <p className="section-subtitle">
            Production-ready enterprise platforms deployed on your cloud, tailored to your
            organization, and built for Indian and global operations.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Product categories">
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
          {filtered.map((product) => (
            <article key={product.id} className="sol-card product-tile">
              <div className="product-tile-top">
                <div className="soft-icon-badge">
                  <ServiceIcon name={product.iconName} size={22} />
                </div>
                <span className="product-timeline">
                  <Clock size={13} /> {product.deploymentTime}
                </span>
              </div>

              <div className="product-replaces-pill">
                <Sparkles size={12} />
                <span>{product.replaces}</span>
              </div>

              <h2>{product.name}</h2>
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
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
