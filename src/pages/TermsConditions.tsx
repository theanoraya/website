import { Link } from 'react-router-dom';
import './Legal.css';

export default function TermsConditions() {
  return (
    <div className="legal-page section">
      <div className="container">
        <div className="section-header center">
          <div className="pill-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>TERMS OF SERVICE</span>
          </div>
          <h1 className="section-title" style={{ marginTop: '1.25rem' }}>
            Terms &amp; <span className="text-blue">Conditions</span>
          </h1>
          <p className="section-subtitle">
            Standard terms governing the use of Anoraya Technologies&apos; website,
            enterprise software products, and engineering services.
          </p>
        </div>

        <article className="sol-card legal-card">
          <p className="legal-meta">
            Effective Date: November 2026 &bull; Anoraya Technologies
          </p>

          <section className="legal-section">
            <h2>1. Scope of Products &amp; Services</h2>
            <p>
              Anoraya Technologies provides enterprise software deployments, custom
              software development, AI automation, social media marketing automation,
              cloud DevOps, and cybersecurity services. Specific deliverables, timelines,
              and SLAs are governed by the Statement of Work (SoW) or service agreement
              executed with each client.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Licensing &amp; Intellectual Property</h2>
            <ul>
              <li>
                Our enterprise software products are licensed in accordance with their
                applicable enterprise and third-party component agreements.
              </li>
              <li>
                Upon full settlement of agreed project fees, clients receive ownership of
                custom-built modules, configurations, and deployment scripts created
                exclusively for their engagement.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Billing, Taxes &amp; Payment Terms</h2>
            <p>
              We support INR (₹) billing with GST-compliant tax invoices for Indian
              entities and USD ($), EUR, or GBP invoicing for international clients.
              Project milestones, setup fees, and optional Annual Maintenance Contracts
              (AMC) are billed as outlined in the accepted proposal.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Cybersecurity &amp; Authorized Testing</h2>
            <p>
              Vulnerability Assessment and Penetration Testing (VAPT) and security
              auditing engagements are performed strictly on domains, servers, and
              applications for which the client provides explicit written authorization.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, Anoraya Technologies
              shall not be liable for indirect, incidental, or consequential damages
              arising from third-party cloud outages, upstream API policy changes, or
              unauthorized modifications made outside our managed maintenance scope.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Governing Law &amp; Contact</h2>
            <p>
              These terms are governed by the laws of India. For questions regarding these
              Terms &amp; Conditions, please email{' '}
              <a href="mailto:hello@anoraya.com">hello@anoraya.com</a> or reach out via our{' '}
              <Link to="/contact">Contact page</Link>.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}

