import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top-grid">
        <div className="footer-col">
          <h4>Solutions</h4>
          <ul>
            <li><Link to="/services?category=Business%20Suites">Enterprise ERP &amp; GST</Link></li>
            <li><Link to="/services?category=Customer%20%26%20Commerce">Smart CRM &amp; Pipelines</Link></li>
            <li><Link to="/services?category=Customer%20%26%20Commerce">D2C Headless Commerce</Link></li>
            <li><Link to="/services?category=Industry%20Platforms">EdTech &amp; LMS Portals</Link></li>
            <li><Link to="/services?category=Industry%20Platforms">Healthcare &amp; Clinic HMS</Link></li>
            <li><Link to="/services?category=AI%20%26%20Custom%20Dev">BI &amp; AI Automation</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Industries</h4>
          <ul>
            <li><Link to="/work">Healthcare &amp; Diagnostics</Link></li>
            <li><Link to="/work">D2C Retail &amp; Exports</Link></li>
            <li><Link to="/work">Education &amp; Coaching</Link></li>
            <li><Link to="/work">Manufacturing &amp; Supply</Link></li>
            <li><Link to="/work">B2B SaaS &amp; Advisory</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">All Solutions</Link></li>
            <li><Link to="/work">Case Studies</Link></li>
            <li><Link to="/contact">Book Consultation</Link></li>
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
              <a href="tel:+919800000000">+91 98000 00000</a>
            </li>
            <li>
              <MapPin size={15} />
              <span>Bengaluru &amp; New Delhi, India</span>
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
        </div>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        ANORAYA
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Anoraya Technologies. All rights reserved.</p>
          <div className="footer-legal">
            <span>INR (₹) &amp; USD ($) Billing</span>
            <span>&bull;</span>
            <span>IST / GMT / EST Overlap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
