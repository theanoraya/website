import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PRODUCTS, SERVICES } from '../data/siteData';
import './Contact.css';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

type MarketRegion = 'India (INR ₹)' | 'International (USD $)';

const INDIA_BUDGETS = [
  'Under ₹75,000',
  '₹75,000 – ₹2,50,000',
  '₹2,50,000 – ₹6,00,000',
  '₹6,00,000+',
];

const GLOBAL_BUDGETS = [
  '$1,500 – $4,000',
  '$4,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService =
    searchParams.get('product') || searchParams.get('service') || PRODUCTS[0].name;

  const [region, setRegion] = useState<MarketRegion>('India (INR ₹)');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(initialService);
  const [budget, setBudget] = useState(INDIA_BUDGETS[1]);
  const [brief, setBrief] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const budgetOptions = region === 'India (INR ₹)' ? INDIA_BUDGETS : GLOBAL_BUDGETS;

  const handleRegionChange = (nextRegion: MarketRegion) => {
    setRegion(nextRegion);
    setBudget(nextRegion === 'India (INR ₹)' ? INDIA_BUDGETS[1] : GLOBAL_BUDGETS[1]);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
    setBotcheck(false);
    setSubmitError(null);
    setSubmitted(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setSubmitError(
        'Form submission is not configured yet. Please set VITE_WEB3FORMS_ACCESS_KEY or email hello@anoraya.com.'
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Project Inquiry from ${name} — ${service}`,
          from_name: 'Anoraya Contact Form',
          name,
          email,
          company: company || 'Not provided',
          region,
          budget,
          service,
          message: brief,
          botcheck,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to submit your inquiry. Please try again.'
        );
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error while submitting your inquiry. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page section">
      <div className="container">
        <div className="contact-header">
          <div className="contact-title-bar">
            <h1>
              Let&apos;s build something{' '}
              <span className="wavy-blue-wrap">
                remarkable.
                <svg
                  className="wavy-underline"
                  viewBox="0 0 220 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 10C48 2 96 14 142 6C174 1 198 6 218 9"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </div>
          <p className="section-subtitle">
            Share your requirements below. Whether you are in India or anywhere worldwide,
            our engineering team responds within 24 hours.
          </p>
        </div>

        <div className="contact-layout">
          <div className="sol-card contact-form-card">
            {submitted ? (
              <div className="submission-success">
                <CheckCircle2 size={44} className="success-icon" />
                <h2>Inquiry Received</h2>
                <p>
                  Thank you, <strong>{name}</strong>. We have logged your request for{' '}
                  <strong>{service}</strong> ({region}, {budget}) and will reach out to{' '}
                  <strong>{email}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleReset}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="region-switch-group">
                  <span className="field-label">Billing &amp; Region Preference</span>
                  <div className="region-tabs" role="group" aria-label="Region preference">
                    {(['India (INR ₹)', 'International (USD $)'] as MarketRegion[]).map(
                      (item) => (
                        <button
                          key={item}
                          type="button"
                          className={`region-tab ${region === item ? 'active' : ''}`}
                          onClick={() => handleRegionChange(item)}
                        >
                          {item}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma / Alex Morgan"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Work Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="contact-company">Company / Organization</label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-budget">Estimated Budget</label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-service">Product / Service Interest</label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <optgroup label="Enterprise Software Products">
                      {PRODUCTS.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Engineering & Growth Services">
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </optgroup>
                    <option value="Dedicated Engineering Pod">
                      Dedicated Engineering Pod
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-brief">Project Brief &amp; Goals *</label>
                  <textarea
                    id="contact-brief"
                    name="message"
                    rows={5}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Tell us about your users, key workflows, target timeline, and integrations..."
                  />
                </div>

                {submitError && (
                  <div className="submission-error" role="alert">
                    <AlertCircle size={18} aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Project Inquiry</span>
                      <Send size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <aside className="contact-sidebar">
            <div className="sol-card contact-info-card">
              <h3>Get in Touch</h3>
              <ul className="info-list">
                <li>
                  <div className="soft-icon-badge">
                    <Mail size={18} />
                  </div>
                  <div>
                    <small>Email</small>
                    <a href="mailto:hello@anoraya.com">hello@anoraya.com</a>
                  </div>
                </li>
                <li>
                  <div className="soft-icon-badge">
                    <Phone size={18} />
                  </div>
                  <div>
                    <small>Phone / WhatsApp (India)</small>
                    <a href="tel:+918700914636">+91 87009 14636</a>
                  </div>
                </li>
                <li>
                  <div className="soft-icon-badge">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <small>Engineering Hubs</small>
                    <span>New Delhi, India</span>
                  </div>
                </li>
                <li>
                  <div className="soft-icon-badge">
                    <Clock size={18} />
                  </div>
                  <div>
                    <small>Availability</small>
                    <span>IST 9:30 AM – 7:30 PM + US/EU Overlap</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="sol-card contact-info-card">
              <div className="global-badge">
                <Globe size={16} />
                <span>India &amp; Global Freelance Desk</span>
              </div>
              <p className="sidebar-note">
                GST-compliant tax invoices for Indian businesses and streamlined
                international contracts (USD / EUR / GBP) for global startups and agencies.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
