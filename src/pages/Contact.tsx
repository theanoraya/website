import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as Flags from 'country-flag-icons/react/3x2';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Search,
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

interface CountryCodeOption {
  iso: keyof typeof Flags;
  name: string;
  code: string;
  flag: string;
}

function CountryFlag({ iso, className }: { iso: keyof typeof Flags; className?: string }) {
  const FlagIcon = Flags[iso];
  return FlagIcon ? <FlagIcon className={className} aria-hidden="true" /> : null;
}

const COUNTRY_CODES: CountryCodeOption[] = [
  // Primary markets
  { iso: 'IN', name: 'India', code: '+91', flag: '🇮🇳' },
  { iso: 'US', name: 'United States', code: '+1', flag: '🇺🇸' },
  { iso: 'GB', name: 'United Kingdom', code: '+44', flag: '🇬🇧' },
  { iso: 'AE', name: 'United Arab Emirates', code: '+971', flag: '🇦🇪' },
  { iso: 'SG', name: 'Singapore', code: '+65', flag: '🇸🇬' },
  { iso: 'AU', name: 'Australia', code: '+61', flag: '🇦🇺' },
  { iso: 'CA', name: 'Canada', code: '+1', flag: '🇨🇦' },
  { iso: 'DE', name: 'Germany', code: '+49', flag: '🇩🇪' },
  { iso: 'FR', name: 'France', code: '+33', flag: '🇫🇷' },
  { iso: 'NL', name: 'Netherlands', code: '+31', flag: '🇳🇱' },
  // Rest of the world (alphabetical)
  { iso: 'AF', name: 'Afghanistan', code: '+93', flag: '🇦🇫' },
  { iso: 'AL', name: 'Albania', code: '+355', flag: '🇦🇱' },
  { iso: 'DZ', name: 'Algeria', code: '+213', flag: '🇩🇿' },
  { iso: 'AD', name: 'Andorra', code: '+376', flag: '🇦🇩' },
  { iso: 'AO', name: 'Angola', code: '+244', flag: '🇦🇴' },
  { iso: 'AR', name: 'Argentina', code: '+54', flag: '🇦🇷' },
  { iso: 'AM', name: 'Armenia', code: '+374', flag: '🇦🇲' },
  { iso: 'AT', name: 'Austria', code: '+43', flag: '🇦🇹' },
  { iso: 'AZ', name: 'Azerbaijan', code: '+994', flag: '🇦🇿' },
  { iso: 'BH', name: 'Bahrain', code: '+973', flag: '🇧🇭' },
  { iso: 'BD', name: 'Bangladesh', code: '+880', flag: '🇧🇩' },
  { iso: 'BY', name: 'Belarus', code: '+375', flag: '🇧🇾' },
  { iso: 'BE', name: 'Belgium', code: '+32', flag: '🇧🇪' },
  { iso: 'BT', name: 'Bhutan', code: '+975', flag: '🇧🇹' },
  { iso: 'BO', name: 'Bolivia', code: '+591', flag: '🇧🇴' },
  { iso: 'BA', name: 'Bosnia & Herzegovina', code: '+387', flag: '🇧🇦' },
  { iso: 'BW', name: 'Botswana', code: '+267', flag: '🇧🇼' },
  { iso: 'BR', name: 'Brazil', code: '+55', flag: '🇧🇷' },
  { iso: 'BN', name: 'Brunei', code: '+673', flag: '🇧🇳' },
  { iso: 'BG', name: 'Bulgaria', code: '+359', flag: '🇧🇬' },
  { iso: 'KH', name: 'Cambodia', code: '+855', flag: '🇰🇭' },
  { iso: 'CM', name: 'Cameroon', code: '+237', flag: '🇨🇲' },
  { iso: 'CL', name: 'Chile', code: '+56', flag: '🇨🇱' },
  { iso: 'CN', name: 'China', code: '+86', flag: '🇨🇳' },
  { iso: 'CO', name: 'Colombia', code: '+57', flag: '🇨🇴' },
  { iso: 'CR', name: 'Costa Rica', code: '+506', flag: '🇨🇷' },
  { iso: 'HR', name: 'Croatia', code: '+385', flag: '🇭🇷' },
  { iso: 'CY', name: 'Cyprus', code: '+357', flag: '🇨🇾' },
  { iso: 'CZ', name: 'Czechia', code: '+420', flag: '🇨🇿' },
  { iso: 'DK', name: 'Denmark', code: '+45', flag: '🇩🇰' },
  { iso: 'DO', name: 'Dominican Republic', code: '+1', flag: '🇩🇴' },
  { iso: 'EC', name: 'Ecuador', code: '+593', flag: '🇪🇨' },
  { iso: 'EG', name: 'Egypt', code: '+20', flag: '🇪🇬' },
  { iso: 'SV', name: 'El Salvador', code: '+503', flag: '🇸🇻' },
  { iso: 'EE', name: 'Estonia', code: '+372', flag: '🇪🇪' },
  { iso: 'ET', name: 'Ethiopia', code: '+251', flag: '🇪🇹' },
  { iso: 'FJ', name: 'Fiji', code: '+679', flag: '🇫🇯' },
  { iso: 'FI', name: 'Finland', code: '+358', flag: '🇫🇮' },
  { iso: 'GE', name: 'Georgia', code: '+995', flag: '🇬🇪' },
  { iso: 'GH', name: 'Ghana', code: '+233', flag: '🇬🇭' },
  { iso: 'GR', name: 'Greece', code: '+30', flag: '🇬🇷' },
  { iso: 'GT', name: 'Guatemala', code: '+502', flag: '🇬🇹' },
  { iso: 'HK', name: 'Hong Kong', code: '+852', flag: '🇭🇰' },
  { iso: 'HU', name: 'Hungary', code: '+36', flag: '🇭🇺' },
  { iso: 'IS', name: 'Iceland', code: '+354', flag: '🇮🇸' },
  { iso: 'ID', name: 'Indonesia', code: '+62', flag: '🇮🇩' },
  { iso: 'IR', name: 'Iran', code: '+98', flag: '🇮🇷' },
  { iso: 'IQ', name: 'Iraq', code: '+964', flag: '🇮🇶' },
  { iso: 'IE', name: 'Ireland', code: '+353', flag: '🇮🇪' },
  { iso: 'IL', name: 'Israel', code: '+972', flag: '🇮🇱' },
  { iso: 'IT', name: 'Italy', code: '+39', flag: '🇮🇹' },
  { iso: 'JM', name: 'Jamaica', code: '+1', flag: '🇯🇲' },
  { iso: 'JP', name: 'Japan', code: '+81', flag: '🇯🇵' },
  { iso: 'JO', name: 'Jordan', code: '+962', flag: '🇯🇴' },
  { iso: 'KZ', name: 'Kazakhstan', code: '+7', flag: '🇰🇿' },
  { iso: 'KE', name: 'Kenya', code: '+254', flag: '🇰🇪' },
  { iso: 'KW', name: 'Kuwait', code: '+965', flag: '🇰🇼' },
  { iso: 'LA', name: 'Laos', code: '+856', flag: '🇱🇦' },
  { iso: 'LV', name: 'Latvia', code: '+371', flag: '🇱🇻' },
  { iso: 'LB', name: 'Lebanon', code: '+961', flag: '🇱🇧' },
  { iso: 'LT', name: 'Lithuania', code: '+370', flag: '🇱🇹' },
  { iso: 'LU', name: 'Luxembourg', code: '+352', flag: '🇱🇺' },
  { iso: 'MO', name: 'Macau', code: '+853', flag: '🇲🇴' },
  { iso: 'MY', name: 'Malaysia', code: '+60', flag: '🇲🇾' },
  { iso: 'MV', name: 'Maldives', code: '+960', flag: '🇲🇻' },
  { iso: 'MT', name: 'Malta', code: '+356', flag: '🇲🇹' },
  { iso: 'MU', name: 'Mauritius', code: '+230', flag: '🇲🇺' },
  { iso: 'MX', name: 'Mexico', code: '+52', flag: '🇲🇽' },
  { iso: 'MD', name: 'Moldova', code: '+373', flag: '🇲🇩' },
  { iso: 'MC', name: 'Monaco', code: '+377', flag: '🇲🇨' },
  { iso: 'MN', name: 'Mongolia', code: '+976', flag: '🇲🇳' },
  { iso: 'MA', name: 'Morocco', code: '+212', flag: '🇲🇦' },
  { iso: 'MM', name: 'Myanmar', code: '+95', flag: '🇲🇲' },
  { iso: 'NA', name: 'Namibia', code: '+264', flag: '🇳🇦' },
  { iso: 'NP', name: 'Nepal', code: '+977', flag: '🇳🇵' },
  { iso: 'NZ', name: 'New Zealand', code: '+64', flag: '🇳🇿' },
  { iso: 'NG', name: 'Nigeria', code: '+234', flag: '🇳🇬' },
  { iso: 'NO', name: 'Norway', code: '+47', flag: '🇳🇴' },
  { iso: 'OM', name: 'Oman', code: '+968', flag: '🇴🇲' },
  { iso: 'PK', name: 'Pakistan', code: '+92', flag: '🇵🇰' },
  { iso: 'PA', name: 'Panama', code: '+507', flag: '🇵🇦' },
  { iso: 'PY', name: 'Paraguay', code: '+595', flag: '🇵🇾' },
  { iso: 'PE', name: 'Peru', code: '+51', flag: '🇵🇪' },
  { iso: 'PH', name: 'Philippines', code: '+63', flag: '🇵🇭' },
  { iso: 'PL', name: 'Poland', code: '+48', flag: '🇵🇱' },
  { iso: 'PT', name: 'Portugal', code: '+351', flag: '🇵🇹' },
  { iso: 'PR', name: 'Puerto Rico', code: '+1', flag: '🇵🇷' },
  { iso: 'QA', name: 'Qatar', code: '+974', flag: '🇶🇦' },
  { iso: 'RO', name: 'Romania', code: '+40', flag: '🇷🇴' },
  { iso: 'RU', name: 'Russia', code: '+7', flag: '🇷🇺' },
  { iso: 'RW', name: 'Rwanda', code: '+250', flag: '🇷🇼' },
  { iso: 'SA', name: 'Saudi Arabia', code: '+966', flag: '🇸🇦' },
  { iso: 'SN', name: 'Senegal', code: '+221', flag: '🇸🇳' },
  { iso: 'RS', name: 'Serbia', code: '+381', flag: '🇷🇸' },
  { iso: 'SK', name: 'Slovakia', code: '+421', flag: '🇸🇰' },
  { iso: 'SI', name: 'Slovenia', code: '+386', flag: '🇸🇮' },
  { iso: 'ZA', name: 'South Africa', code: '+27', flag: '🇿🇦' },
  { iso: 'KR', name: 'South Korea', code: '+82', flag: '🇰🇷' },
  { iso: 'ES', name: 'Spain', code: '+34', flag: '🇪🇸' },
  { iso: 'LK', name: 'Sri Lanka', code: '+94', flag: '🇱🇰' },
  { iso: 'SE', name: 'Sweden', code: '+46', flag: '🇸🇪' },
  { iso: 'CH', name: 'Switzerland', code: '+41', flag: '🇨🇭' },
  { iso: 'TW', name: 'Taiwan', code: '+886', flag: '🇹🇼' },
  { iso: 'TZ', name: 'Tanzania', code: '+255', flag: '🇹🇿' },
  { iso: 'TH', name: 'Thailand', code: '+66', flag: '🇹🇭' },
  { iso: 'TN', name: 'Tunisia', code: '+216', flag: '🇹🇳' },
  { iso: 'TR', name: 'Turkey', code: '+90', flag: '🇹🇷' },
  { iso: 'UG', name: 'Uganda', code: '+256', flag: '🇺🇬' },
  { iso: 'UA', name: 'Ukraine', code: '+380', flag: '🇺🇦' },
  { iso: 'UY', name: 'Uruguay', code: '+598', flag: '🇺🇾' },
  { iso: 'UZ', name: 'Uzbekistan', code: '+998', flag: '🇺🇿' },
  { iso: 'VE', name: 'Venezuela', code: '+58', flag: '🇻🇪' },
  { iso: 'VN', name: 'Vietnam', code: '+84', flag: '🇻🇳' },
  { iso: 'ZM', name: 'Zambia', code: '+260', flag: '🇿🇲' },
  { iso: 'ZW', name: 'Zimbabwe', code: '+263', flag: '🇿🇼' },
];

const DIVISION_DEFAULT_SERVICE: Record<string, string> = {
  'security-cloud': 'Zero-Trust Cloud & SOC Hardening',
  'ai-studio': 'AI Agents, RAG & LLM Engineering',
  'engineering-ai': 'AI Agents, RAG & LLM Engineering',
  'software-saas': 'Custom Software & SaaS Development',
  'cloud-devops': 'Cloud, DevOps & Self-Hosted Infrastructure',
  growth: 'Performance Marketing, SEO & Lead Gen',
};

const INTENT_DEFAULT_SERVICE: Record<string, string> = {
  'security-audit': 'VAPT, Penetration Testing & Security Audits',
  vapt: 'VAPT, Penetration Testing & Security Audits',
  'vapt-audit': 'VAPT, Penetration Testing & Security Audits',
  vault: 'Zero-Trust Cloud & SOC Hardening',
  'zero-trust': 'Zero-Trust Cloud & SOC Hardening',
  'ai-audit': 'AI Agents, RAG & LLM Engineering',
  'ai-agent': 'AI Agents, RAG & LLM Engineering',
  rag: 'AI Agents, RAG & LLM Engineering',
  'dedicated-pod': 'Dedicated Engineering Pod',
  pod: 'Dedicated Engineering Pod',
};

const PACKAGE_DEFAULT_SERVICE: Record<string, string> = {
  'posture-audit': 'Zero-Trust Cloud & SOC Hardening',
  'full-vapt': 'VAPT, Penetration Testing & Security Audits',
  'vault-infra-build': 'Zero-Trust Cloud & SOC Hardening',
};

function resolveServiceFromParams(searchParams: URLSearchParams): string {
  const explicit = searchParams.get('product') || searchParams.get('service');
  if (explicit) {
    const normalized = explicit.trim().toLowerCase();
    const matchedProduct = PRODUCTS.find(
      (p) => p.name.toLowerCase() === normalized || p.id.toLowerCase() === normalized,
    );
    if (matchedProduct) return matchedProduct.name;

    const matchedService = SERVICES.find(
      (s) =>
        s.title.toLowerCase() === normalized ||
        s.shortTitle.toLowerCase() === normalized ||
        s.id.toLowerCase() === normalized,
    );
    if (matchedService) return matchedService.title;

    if (normalized === 'dedicated engineering pod') return 'Dedicated Engineering Pod';
    return explicit;
  }

  const pkg = searchParams.get('package')?.trim().toLowerCase();
  if (pkg && PACKAGE_DEFAULT_SERVICE[pkg]) {
    return PACKAGE_DEFAULT_SERVICE[pkg];
  }

  const intent = searchParams.get('intent')?.trim().toLowerCase();
  if (intent && INTENT_DEFAULT_SERVICE[intent]) {
    return INTENT_DEFAULT_SERVICE[intent];
  }

  const division = searchParams.get('division')?.trim().toLowerCase();
  if (division && DIVISION_DEFAULT_SERVICE[division]) {
    return DIVISION_DEFAULT_SERVICE[division];
  }

  const model = searchParams.get('model')?.trim().toLowerCase();
  if (model === 'pod' || model === 'retainer') {
    return 'Dedicated Engineering Pod';
  }

  return PRODUCTS[0].name;
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = resolveServiceFromParams(searchParams);
  const regionParam = searchParams.get('region')?.trim().toLowerCase();
  const initialRegion: MarketRegion =
    regionParam === 'global' || regionParam === 'international'
      ? 'International (USD $)'
      : 'India (INR ₹)';

  const [region, setRegion] = useState<MarketRegion>(initialRegion);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryKey, setCountryKey] = useState(
    initialRegion === 'International (USD $)' ? 'US|+1' : 'IN|+91',
  );
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(initialService);
  const [budget, setBudget] = useState(
    initialRegion === 'International (USD $)' ? GLOBAL_BUDGETS[1] : INDIA_BUDGETS[1],
  );
  const [brief, setBrief] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const countryPickerRef = useRef<HTMLDivElement>(null);
  const countrySearchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setService(resolveServiceFromParams(searchParams));
  }, [searchParams]);

  const selectedCountry =
    COUNTRY_CODES.find((c) => `${c.iso}|${c.code}` === countryKey) || COUNTRY_CODES[0];
  const countryCode = selectedCountry.code;
  const budgetOptions = region === 'India (INR ₹)' ? INDIA_BUDGETS : GLOBAL_BUDGETS;

  const filteredCountries = COUNTRY_CODES.filter((c) => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.code.replace('+', '').includes(q.replace('+', '')) ||
      c.iso.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (!countryDropdownOpen) return;
    countrySearchInputRef.current?.focus();

    const handleClickOutside = (event: MouseEvent) => {
      if (
        countryPickerRef.current &&
        !countryPickerRef.current.contains(event.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCountryDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [countryDropdownOpen]);

  const handleRegionChange = (nextRegion: MarketRegion) => {
    setRegion(nextRegion);
    setBudget(nextRegion === 'India (INR ₹)' ? INDIA_BUDGETS[1] : GLOBAL_BUDGETS[1]);
    if (!phone.trim()) {
      setCountryKey(nextRegion === 'India (INR ₹)' ? 'IN|+91' : 'US|+1');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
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
          phone: phone.trim() ? `${countryCode} ${phone.trim()}` : 'Not provided',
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
                    <label htmlFor="contact-phone">Phone / WhatsApp</label>
                    <div className="phone-input-group" ref={countryPickerRef}>
                      <button
                        type="button"
                        id="contact-country-code"
                        className="country-code-trigger"
                        aria-haspopup="listbox"
                        aria-expanded={countryDropdownOpen}
                        aria-label={`Country code: ${selectedCountry.name} (${selectedCountry.code})`}
                        onClick={() => setCountryDropdownOpen((prev) => !prev)}
                      >
                        <span className="country-trigger-label">
                          <CountryFlag iso={selectedCountry.iso} className="country-flag-svg" />
                          <span>{selectedCountry.code}</span>
                        </span>
                        <ChevronDown
                          size={14}
                          className={`country-chevron${countryDropdownOpen ? ' open' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      {countryDropdownOpen && (
                        <div className="country-dropdown">
                          <div className="country-search-box">
                            <Search size={14} className="country-search-icon" aria-hidden="true" />
                            <input
                              ref={countrySearchInputRef}
                              type="text"
                              className="country-search-input"
                              placeholder="Search country or code..."
                              aria-label="Search country or phone code"
                              value={countrySearch}
                              onChange={(e) => setCountrySearch(e.target.value)}
                            />
                          </div>
                          <ul
                            className="country-options-list"
                            role="listbox"
                            aria-label="Country codes"
                          >
                            {filteredCountries.length > 0 ? (
                              filteredCountries.map((c) => {
                                const key = `${c.iso}|${c.code}`;
                                const isSelected = key === countryKey;
                                return (
                                  <li key={c.iso} role="option" aria-selected={isSelected}>
                                    <button
                                      type="button"
                                      className={`country-option-btn${isSelected ? ' active' : ''}`}
                                      onClick={() => {
                                        setCountryKey(key);
                                        setCountryDropdownOpen(false);
                                        setCountrySearch('');
                                      }}
                                    >
                                      <span className="country-option-main">
                                        <CountryFlag iso={c.iso} className="country-flag-svg" />
                                        <span className="country-option-name">{c.name}</span>
                                      </span>
                                      <span className="country-option-code">{c.code}</span>
                                    </button>
                                  </li>
                                );
                              })
                            ) : (
                              <li className="country-empty">No matching country</li>
                            )}
                          </ul>
                        </div>
                      )}

                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={countryCode === '+91' ? '98765 43210' : '555 234 5678'}
                      />
                    </div>
                  </div>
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
                </div>

                <div className="form-row-2">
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
