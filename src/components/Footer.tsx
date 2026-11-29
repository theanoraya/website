import { Link } from 'react-router-dom';
import {
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Footer.css';

export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer className="footer">
      <div className="container footer-top-grid">
        <div className="footer-col">
          <h4>Products</h4>
          <ul>
            <li><Link to="/products?category=Business%20%26%20Ops">Anoraya ERP &amp; Billing</Link></li>
            <li><Link to="/products?category=Customer%20%26%20Growth">Anoraya CRM &amp; Pipelines</Link></li>
            <li><Link to="/products?category=Customer%20%26%20Growth">Anoraya Social Studio</Link></li>
            <li><Link to="/products?category=AI%20%26%20Automation">Anoraya AI Workspace</Link></li>
            <li><Link to="/products?category=Cybersecurity">Anoraya SIEM &amp; Vault</Link></li>
            <li><Link to="/products?category=Customer%20%26%20Growth">Anoraya D2C Commerce</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/services?category=AI%20%26%20Automation">AI Agents &amp; RAG</Link></li>
            <li><Link to="/services?category=Custom%20Development">Custom Software &amp; SaaS</Link></li>
            <li><Link to="/services?category=Marketing%20%26%20Growth">Social Media Marketing</Link></li>
            <li><Link to="/services?category=Cybersecurity">Cybersecurity &amp; VAPT</Link></li>
            <li><Link to="/services?category=Cloud%20%26%20Infrastructure">Cloud &amp; Infrastructure</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/services">All Services</Link></li>
            <li><Link to="/ai-studio">Anoraya AI Studio</Link></li>
            <li><Link to="/contact">Book Consultation</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <ul className="footer-contact-list">
            <li>
              <Mail size={15} />
              <a href="mailto:hello@anoraya.com">hello@anoraya.com</a>
            </li>
            <li>
              <Phone size={15} />
              <a href="tel:+918700914636">+91 87009 14636</a>
            </li>
            <li>
              <MapPin size={15} />
              <span>New Delhi, India</span>
            </li>
          </ul>

          <div className="footer-badges">
            <span className="footer-cert-badge">
              <ShieldCheck size={14} /> GST &amp; Enterprise Ready
            </span>
            <span className="footer-cert-badge">
              <Globe size={14} /> India &amp; Global Delivery
            </span>
          </div>

          {/* Social Links */}
          {/* <div className="footer-social-row" aria-label="Social media links">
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
              href="https://x.com/anorayatech"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Anoraya on X (Twitter)"
              title="X (Twitter)"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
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
            <a
              href="https://www.instagram.com/anorayatech"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Anoraya on Instagram"
              title="Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@anorayatech"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Anoraya on YouTube"
              title="YouTube"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </a>
          </div> */}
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
            <span>&bull;</span>
            {/* <span>INR (₹) &amp; USD ($) Billing</span> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
