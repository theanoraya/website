import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Footer.css';

export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer className="footer">
      <div className="container footer-top-grid">
        <div className="footer-col">
          <h4>Practice Divisions</h4>
          <ul>
            <li><Link to="/ai-studio">Anoraya AI Studio</Link></li>
            <li><Link to="/security-cloud">Anoraya Security &amp; Cloud</Link></li>
            <li><Link to="/software-saas">Anoraya Software &amp; SaaS</Link></li>
            <li><Link to="/cloud-devops">Anoraya Cloud &amp; DevSecOps</Link></li>
            <li><Link to="/growth">Anoraya Growth &amp; Revenue</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Delivery &amp; Governance</h4>
          <ul>
            <li><Link to="/delivery-model">How We Work (Delivery Model)</Link></li>
            <li><Link to="/case-studies">Enterprise Case Studies</Link></li>
            <li><Link to="/security-cloud#vapt-preview">Sample VAPT Audit Report</Link></li>
            <li><Link to="/contact?intent=strategy-call">Book a Strategy Call</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Group &amp; Legal</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/services">All Services</Link></li>
            <li><Link to="/about">About Anoraya</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Global Desk</h4>
          <ul className="footer-contact-list">
            <li>
              <Mail size={15} />
              <a href="mailto:hello@theanoraya.com">hello@theanoraya.com</a>
            </li>
            <li>
              <Phone size={15} />
              <a href="tel:+918700914636">+91 87009 14636</a>
            </li>
            <li>
              <MapPin size={15} />
              <span>New Delhi, India (US / UK / EU / MENA Overlap)</span>
            </li>
          </ul>

          <div className="footer-badges">
            <span className="footer-cert-badge">
              <ShieldCheck size={14} /> Mutual NDA &amp; Day-1 IP
            </span>
            <span className="footer-cert-badge">
              <Globe size={14} /> EST / GMT / CET / GST Overlap
            </span>
          </div>

          <div className="footer-social-row" aria-label="Social media links">
            <a
              href="https://www.linkedin.com/company/anoraya"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Anoraya on LinkedIn"
              title="LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://github.com/anoraya"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Anoraya on GitHub"
              title="GitHub"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        <span className="footer-watermark-logo">
          <img
            src={theme === 'dark' ? '/logo-dark.svg' : '/logo-light.svg'}
            alt=""
            className="footer-watermark-logo-img"
          />
        </span>
        {'ANORAYA'.split('').map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="footer-watermark-letter"
            style={{ '--letter-index': index + 1 } as React.CSSProperties}
          >
            {char}
          </span>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Anoraya Technologies. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>&bull;</span>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
