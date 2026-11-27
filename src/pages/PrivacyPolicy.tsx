import { Link } from 'react-router-dom';
import './Legal.css';

export default function PrivacyPolicy() {
  return (
    <div className="legal-page section">
      <div className="container">
        <div className="section-header center">
          <div className="pill-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>LEGAL &amp; DATA PROTECTION</span>
          </div>
          <h1 className="section-title" style={{ marginTop: '1.25rem' }}>
            Privacy <span className="text-blue">Policy</span>
          </h1>
          <p className="section-subtitle">
            How Anoraya Technologies collects, uses, and protects your business and
            personal information.
          </p>
        </div>

        <article className="sol-card legal-card">
          <p className="legal-meta">
            Effective Date: November 2026 &bull; Applies to Anoraya Technologies
            (anoraya.com)
          </p>

          <section className="legal-section">
            <h2>1. Information We Collect</h2>
            <p>
              When you submit a consultation or project inquiry, request a product demo,
              or contact our team, we may collect:
            </p>
            <ul>
              <li>Contact details such as your full name, work email, phone number, and company name.</li>
              <li>Project scope details, preferred billing region (INR or USD), and technical requirements.</li>
              <li>Basic technical telemetry (browser type, theme preference, and anonymized usage logs) to keep our site fast and reliable.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>2. How We Use Your Information</h2>
            <p>We use the information you share strictly to:</p>
            <ul>
              <li>Prepare technical proposals, deployment timelines, and pricing estimates.</li>
              <li>Deliver enterprise software solutions, AI automation, cybersecurity audits, and custom development services.</li>
              <li>Communicate project milestones, invoices, and support updates.</li>
            </ul>
            <p>
              We never sell, rent, or trade your contact or business data to third-party
              marketers or data brokers.
            </p>
          </section>

          <section className="legal-section">
            <h2>3. Self-Hosted &amp; Client Cloud Ownership</h2>
            <p>
              For our enterprise software products (such as Anoraya ERP, CRM, AI
              Workspace, and SIEM), all operational databases and application instances
              are deployed on your designated cloud infrastructure or private servers.
              You retain 100% custody and ownership of your business data.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Data Security &amp; Compliance</h2>
            <p>
              We follow industry-standard security controls including TLS encryption in
              transit, role-based access control, least-privilege server access, and
              regular security reviews aligned with India&apos;s DPDP Act and international
              GDPR principles.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Your Rights &amp; Contact</h2>
            <p>
              You may request access to, correction of, or deletion of your personal
              contact records at any time by emailing{' '}
              <a href="mailto:hello@anoraya.com">hello@anoraya.com</a> or visiting our{' '}
              <Link to="/contact">Contact page</Link>.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}

