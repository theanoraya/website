import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/products', label: 'Products', isNew: false },
  { to: '/services', label: 'Services', isNew: false },
  { to: '/about', label: 'About Us', isNew: false },
  { to: '/services?category=AI%20%26%20Automation', label: 'AI Studio', isNew: true },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`navbar-wrapper${isScrolled ? ' scrolled' : ''}${mobileOpen ? ' mobile-open' : ''}`}
    >
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand-logo" onClick={closeMobile}>
          <span className="brand-grid-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand-wordmark">ANORAYA</span>
        </Link>

        <div className="nav-desktop">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive && !item.isNew ? 'active' : ''}`}
            >
              <span>{item.label}</span>
              {item.isNew && <span className="nav-new-badge">NEW</span>}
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

          <Link to="/contact" className="nav-contact-pill">
            Contact Us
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
            <NavLink to="/" end onClick={closeMobile} className="mobile-nav-link">
              Home
            </NavLink>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={closeMobile}
                className="mobile-nav-link"
              >
                <span>{item.label}</span>
                {item.isNew && <span className="nav-new-badge">NEW</span>}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary mobile-cta" onClick={closeMobile}>
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
