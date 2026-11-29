import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Bot,
  ChevronDown,
  CloudCog,
  Code2,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const DIVISION_LINKS = [
  {
    id: 'ai-studio',
    label: 'Anoraya AI Studio',
    to: '/ai-studio',
    desc: 'Autonomous AI Agents, RAG Pipelines & Document Vision AI',
    accent: 'cyan',
    Icon: Bot,
  },
  {
    id: 'security-cloud',
    label: 'Anoraya Security & Cloud',
    to: '/security-cloud',
    desc: 'Encrypted Vaults, VAPT Audits, Zero-Trust & SOC2/ISO',
    accent: 'emerald',
    Icon: ShieldCheck,
  },
  {
    id: 'software-saas',
    label: 'Anoraya Software & SaaS',
    to: '/software-saas',
    desc: 'Custom Web/Mobile Platforms, ERP/CRM & Enterprise MVPs',
    accent: 'rose',
    Icon: Code2,
  },
  {
    id: 'cloud-devops',
    label: 'Anoraya Cloud & DevSecOps',
    to: '/cloud-devops',
    desc: 'Kubernetes, Terraform IaC, Multi-Region SRE & CI/CD',
    accent: 'purple',
    Icon: CloudCog,
  },
  {
    id: 'growth',
    label: 'Anoraya Growth & Revenue',
    to: '/growth',
    desc: 'Programmatic SEO, AI Content Engines & B2B Attribution',
    accent: 'amber',
    Icon: TrendingUp,
  },
] as const;

const TOP_LEVEL_LINKS = [
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/delivery-model', label: 'How We Work' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDivisionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setDivisionsOpen(false);
  };

  return (
    <header
      className={`navbar-wrapper${isScrolled ? ' scrolled' : ''}${mobileOpen ? ' mobile-open' : ''}`}
    >
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand-logo" onClick={closeAll}>
          <img
            src={theme === 'dark' ? '/logo-dark.svg' : '/logo-light.svg'}
            alt=""
            className="brand-logo-mark"
            width={28}
            height={28}
            aria-hidden="true"
          />
          <span className="brand-wordmark">ANORAYA</span>
        </Link>

        <div className="nav-desktop">
          <div
            ref={dropdownRef}
            className="nav-dropdown-wrapper"
            onMouseEnter={() => setDivisionsOpen(true)}
            onMouseLeave={() => setDivisionsOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger${divisionsOpen ? ' active' : ''}`}
              aria-expanded={divisionsOpen}
              aria-haspopup="true"
              onClick={() => setDivisionsOpen((prev) => !prev)}
            >
              <span>Divisions</span>
              <ChevronDown
                size={15}
                className={`nav-chevron${divisionsOpen ? ' rotated' : ''}`}
                aria-hidden="true"
              />
            </button>

            {divisionsOpen && (
              <div className="nav-dropdown-menu" role="menu" aria-label="Anoraya Practice Divisions">
                {DIVISION_LINKS.map(({ id, label, to, desc, accent, Icon }) => (
                  <NavLink
                    key={id}
                    to={to}
                    role="menuitem"
                    onClick={closeAll}
                    className={({ isActive }) =>
                      `nav-dropdown-item accent-${accent}${isActive ? ' active' : ''}`
                    }
                  >
                    <span className={`nav-dropdown-icon accent-${accent}`} aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="nav-dropdown-text">
                      <span className="nav-dropdown-title">{label}</span>
                      <span className="nav-dropdown-desc">{desc}</span>
                    </span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {TOP_LEVEL_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeAll}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <Link to="/contact?intent=strategy-call" className="nav-contact-pill" onClick={closeAll}>
            Book a Strategy Call
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            <div className="mobile-section-label">Practice Divisions</div>
            {DIVISION_LINKS.map(({ id, label, to, desc }) => (
              <NavLink
                key={id}
                to={to}
                onClick={closeAll}
                className="mobile-nav-link mobile-division-link"
              >
                <span>{label}</span>
                <small>{desc}</small>
              </NavLink>
            ))}

            <div className="mobile-section-label">Group &amp; Delivery</div>
            {TOP_LEVEL_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeAll}
                className="mobile-nav-link"
              >
                <span>{item.label}</span>
              </NavLink>
            ))}

            <Link
              to="/contact?intent=strategy-call"
              className="btn btn-primary mobile-cta"
              onClick={closeAll}
            >
              Book a Strategy Call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
