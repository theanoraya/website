import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Film,
  Globe,
  Layers,
  Megaphone,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import './AIStudio.css';
import './DivisionPages.css';

const GROWTH_KPIS = [
  { value: '+826%', label: 'Programmatic SEO Lift' },
  { value: '4.1x', label: 'Blended Pipeline ROAS' },
  { value: '100%', label: 'CRM Deal Attribution' },
];

const GROWTH_PILLARS = [
  {
    icon: Film,
    title: 'Social Media Engines & Short-Form Video Production',
    summary:
      'High-retention Instagram Reels, YouTube Shorts, and LinkedIn visual carousels; faceless/animated brand storytelling; automated daily market/industry graphics; and full social calendar management.',
    tech: ['Reels & Shorts', 'LinkedIn Carousels', 'Animated Storytelling', 'Calendar Ops'],
  },
  {
    icon: Globe,
    title: 'Programmatic SEO & Organic Search Dominance',
    summary:
      'Technical SEO architecture, high-intent landing page scaling, schema markup, and authority content clusters built to capture bottom-of-funnel Google and AI search traffic.',
    tech: ['Programmatic SEO', 'JSON-LD Schema', 'Core Web Vitals', 'AI Search'],
  },
  {
    icon: Megaphone,
    title: 'Performance Marketing & Paid Acquisition',
    summary:
      'ROI-driven Meta (Instagram/Facebook), Google Search, and LinkedIn ad campaigns with server-side conversion tracking, continuous A/B creative testing, and CAC reduction.',
    tech: ['Meta & Google Ads', 'LinkedIn ABM', 'Server-Side CAPI', 'A/B Creative'],
  },
  {
    icon: Target,
    title: 'B2B Outbound & Conversion Rate Optimization (CRO)',
    summary:
      'Automated LinkedIn founder branding, multi-channel outbound lead sequences, landing page redesigns, and CRM pipeline automation (HubSpot/WhatsApp/Email).',
    tech: ['Founder Branding', 'Landing Page CRO', 'HubSpot / WhatsApp', 'Outbound Sync'],
  },
];

const REELS_SHOWCASE = [
  {
    id: 'reel-1',
    format: 'ANIMATED EXPLAINER REEL',
    title: 'Why 80% of SaaS MVPs Stall at Month 3',
    hook: '0–3s Visual Hook + Kinetic Subtitles',
    retention: '68% Avg. Watch-Through',
    metric: '142K Organic Views',
  },
  {
    id: 'reel-2',
    format: 'DYNAMIC INFOGRAPHIC SHORT',
    title: 'Daily FinTech & Market Breakdown Engine',
    hook: 'Automated Python Data Card + AI Voice',
    retention: '74% 3-Second Hold Rate',
    metric: '4.2x Engagement Lift',
  },
  {
    id: 'reel-3',
    format: 'PRODUCT STORYTELLING',
    title: '60-Second Workflow Demo → Demo Booking',
    hook: 'Problem Agitation + Live UI Walkthrough',
    retention: '3.8% Link-in-Bio CTR',
    metric: '48 Qualified Demos/Mo',
  },
];

const CAROUSEL_SLIDES = [
  {
    slide: 'SLIDE 01 / 04 • HOOK',
    headline: 'How We Scaled B2B Organic Pipeline +826% Without Paid Ad Bloat',
    body: 'Most teams publish random blog posts. We engineered 420 intent-clustered comparison & integration pages with sub-1s LCP.',
    tag: 'LinkedIn & IG Carousel',
  },
  {
    slide: 'SLIDE 02 / 04 • ARCHITECTURE',
    headline: 'Automated Daily Market & Industry Data-Card Pipeline',
    body: 'Python + Canvas rendering transforms live market and product telemetry into brand-locked social graphics every morning at 07:00.',
    tag: 'Zero Manual Design Bottleneck',
  },
  {
    slide: 'SLIDE 03 / 04 • DISTRIBUTION',
    headline: 'Cross-Platform Hook Testing Across Reels, Shorts & LinkedIn',
    body: 'Every core insight ships as a 45s vertical video, a 7-slide LinkedIn deck, and an SEO-indexed landing asset.',
    tag: 'Multi-Channel Flywheel',
  },
  {
    slide: 'SLIDE 04 / 04 • ATTRIBUTION',
    headline: 'Tied Directly to HubSpot SQLs & Closed-Won Revenue',
    body: 'UTM-governed lead magnets and interactive calculators feed conversion signals back into Meta/Google CAPI.',
    tag: '4.1x Blended ROAS',
  },
];

const FLYWHEEL_LAYERS = [
  {
    id: 'attention',
    layer: 'LAYER 01 • TOP OF FUNNEL',
    title: 'Automated Attention Engine',
    shortLabel: 'Reels/Shorts + LinkedIn + pSEO',
    y: 22,
    summary:
      'Daily Reels/Shorts, LinkedIn thought leadership, and Programmatic SEO pages driving targeted, high-intent traffic without relying solely on rising ad CPMs.',
    bullets: [
      '20–30 vertical Reels/Shorts + 12 LinkedIn/IG carousels monthly',
      'Programmatic SEO landing pages capturing bottom-of-funnel queries',
      'Automated daily industry data graphics & founder thought leadership',
    ],
    kpi: '300% – 826% Organic Reach & Search Lift',
  },
  {
    id: 'capture',
    layer: 'LAYER 02 • CONVERSION',
    title: 'Capture & Lead Magnets',
    shortLabel: 'Landing Pages + Calculators + WA',
    y: 102,
    summary:
      'High-converting landing pages, interactive ROI calculators, and WhatsApp/email lead capture workflows engineered for friction-free qualification.',
    bullets: [
      'CRO-tested above-the-fold messaging & social proof blocks',
      'Interactive ROI & diagnostic calculators built in React/Next.js',
      'Instant WhatsApp Business API & email lead magnet delivery',
    ],
    kpi: '3.4x Landing Page Conversion Lift',
  },
  {
    id: 'nurture',
    layer: 'LAYER 03 • RETENTION',
    title: 'Nurture & Retargeting',
    shortLabel: 'Email/WA Drips + Meta/Google Ads',
    y: 182,
    summary:
      'Automated email/WhatsApp drips paired with Meta and Google retargeting ads keep warm prospects engaged until they book a demo or purchase.',
    bullets: [
      'Behavior-triggered email & WhatsApp follow-up sequences',
      'Dynamic Meta, YouTube & Google retargeting creative rotation',
      'Lead scoring & instant Slack/CRM alerts for sales teams',
    ],
    kpi: '-52% Cost Per Qualified Demo',
  },
  {
    id: 'attribution',
    layer: 'LAYER 04 • REVENUE',
    title: 'Revenue Attribution',
    shortLabel: 'CRM + GA4 + CPL/CAC/ROAS',
    y: 262,
    summary:
      'Live CRM & GA4 dashboard tracking exact Cost Per Lead (CPL), Customer Acquisition Cost (CAC), and ROAS across every creative and keyword.',
    bullets: [
      'Server-side GTM & Meta/LinkedIn/Google CAPI event sync',
      'HubSpot / Salesforce deal-stage attribution per campaign',
      'Weekly Looker Studio executive scorecard—zero vanity metrics',
    ],
    kpi: '4.1x Blended Pipeline ROAS',
  },
];

const GROWTH_PACKAGES = [
  {
    id: 'social-content-engine',
    badge: 'RETAINER 01',
    duration: 'Monthly',
    title: 'Social Media & Short-Form Content Engine',
    description:
      'Consistent, high-retention vertical video and carousel production that turns your brand into a category authority.',
    deliverables: [
      '20–30 custom Reels/Shorts with hook & retention optimization',
      '12 high-craft LinkedIn/Instagram visual carousels',
      'Complete topic research, scripting, voiceover & editing',
      'Multi-platform scheduling & monthly performance teardown',
    ],
    ctaLabel: 'Launch Content Engine',
    featured: false,
  },
  {
    id: 'seo-accelerator',
    badge: 'SPRINT 02 • HIGH IMPACT',
    duration: '90-Day Sprint',
    title: 'Search & Technical SEO Accelerator',
    description:
      'Build a compounding organic acquisition moat across Google and AI search with programmatic landing pages.',
    deliverables: [
      'Full technical site audit & Core Web Vitals remediation',
      'Commercial keyword & entity cluster architecture',
      'Programmatic landing page & JSON-LD schema rollout',
      'High-authority content production & Search Console sync',
    ],
    ctaLabel: 'Start 90-Day SEO Sprint',
    featured: true,
  },
  {
    id: 'revenue-pod',
    badge: 'RETAINER 03',
    duration: 'Monthly Retainer',
    title: 'Full-Stack Revenue Pod',
    description:
      'A dedicated Growth Strategist, Video/Graphic Designer, and Performance Marketer operating under one unified KPI target.',
    deliverables: [
      'End-to-end social channels, paid ads & CRO funnel ownership',
      'Continuous A/B ad creative & landing page testing',
      'Server-side CAPI + HubSpot/WhatsApp CRM automation',
      'Weekly executive CPL, CAC & ROAS attribution reviews',
    ],
    ctaLabel: 'Book Revenue Pod',
    featured: false,
  },
];

const MARKETING_STACK_ROWS = [
  {
    category: 'Social & Video Production',
    items: [
      'Automated Canvas/Python Visual Pipelines',
      'CapCut / Premiere Motion Editing',
      'AI Voice & Character Workflows',
      'Multi-Platform Scheduling',
    ],
  },
  {
    category: 'SEO & Analytics',
    items: [
      'Google Search Console',
      'Ahrefs / SEMrush',
      'GA4',
      'Server-Side GTM',
      'Looker Studio Live Dashboards',
    ],
  },
  {
    category: 'Paid Media & CRM',
    items: [
      'Meta Ads Manager',
      'Google Ads',
      'LinkedIn Campaign Manager',
      'HubSpot',
      'WhatsApp Business API',
    ],
  },
];

const GROWTH_CASE_STUDIES = [
  {
    id: 'social-scaling',
    badge: 'SOCIAL MEDIA & BRAND SCALING',
    title: 'Scaling Financial & Educational Short-Form Channels to 1M+ Organic Views',
    baseline: 'Low-frequency static posts generated < 2k monthly impressions and minimal app/site referrals.',
    execution:
      'Built repeatable animated character and whiteboard infographic workflows with hook-tested Reels/Shorts.',
    metrics: [
      { value: '1M+', label: 'Organic Views' },
      { value: '4.2x', label: 'Engagement Rate' },
      { value: 'Daily', label: 'App/Site Signups' },
    ],
  },
  {
    id: 'programmatic-seo-growth',
    badge: 'ORGANIC SEARCH & PROGRAMMATIC SEO',
    title: 'Engineering Dynamic Sitemaps & Landing Pages for 300% Organic Traffic Growth',
    baseline: 'Core category keywords were unindexed due to slow CSR rendering and missing structured schema.',
    execution:
      'Shipped dynamic sitemaps, Next.js SSR/ISR templates, and JSON-LD schema to capture high-intent search.',
    metrics: [
      { value: '+300%', label: 'Organic Traffic' },
      { value: '$0', label: 'Extra Ad Spend' },
      { value: '0.9s', label: 'Page LCP Speed' },
    ],
  },
  {
    id: 'b2b-lead-gen',
    badge: 'B2B LEAD GENERATION',
    title: 'Building an Automated LinkedIn + Performance Funnel for Enterprise Services',
    baseline: 'Generic paid campaigns produced high CPL and low demo-to-close qualification rates.',
    execution:
      'Combined founder LinkedIn carousels, targeted creative testing, and CRO-redesigned landing pages.',
    metrics: [
      { value: '-52%', label: 'Cost Per Demo' },
      { value: '4.1x', label: 'Pipeline ROAS' },
      { value: '100%', label: 'CRM Attributed' },
    ],
  },
];

const GOVERNANCE_PILLARS = [
  {
    icon: BarChart3,
    title: 'No Vanity Metric Fluff',
    description:
      'Weekly dashboards report qualified leads, pipeline value, CAC, and ROAS—never padded with empty impressions.',
  },
  {
    icon: ShieldCheck,
    title: '100% Creative & Ad Account Ownership',
    description:
      'All raw project files, design templates, ad accounts, and pixel data remain strictly inside your company accounts.',
  },
  {
    icon: Sparkles,
    title: 'Strict Brand Voice Guardrails',
    description:
      'Every script, post, and ad creative follows an approved Brand Playbook and technical accuracy check before publishing.',
  },
];

const GROWTH_FAQS = [
  {
    id: 'end-to-end-reels',
    question: 'Do you handle scripting, voiceovers, and editing for Reels/Shorts end-to-end?',
    answer:
      'Yes—from topic research and hook scripting to AI/studio voiceovers, motion editing, and final vertical export.',
  },
  {
    id: 'timeline-results',
    question: 'How quickly can we expect results from Social Media vs. SEO vs. Paid Ads?',
    answer:
      'Paid ads generate pipeline within 7–14 days; social content engines compound in 30–60 days; SEO builds durable compounding traffic over 60–90 days.',
  },
  {
    id: 'analytics-integration',
    question: 'Can you integrate our website/SaaS analytics directly with our social and ad campaigns?',
    answer:
      'Yes—our engineering team sets up custom conversion events, Server-Side GTM, and HubSpot/WhatsApp CRM webhooks.',
  },
  {
    id: 'b2b-and-d2c',
    question: 'Do you work with both B2B tech companies and consumer/D2C brands?',
    answer:
      'Yes, with dedicated creative pods tailored to each funnel—whether B2B demo acquisition or high-velocity D2C conversion.',
  },
];

const SNAPSHOTS = [
  {
    id: 'pseo',
    tabLabel: 'Programmatic SEO (6-Mo)',
    headline: 'B2B Developer Infrastructure SaaS — Organic Pipeline Expansion',
    summary:
      'Deployed 420 programmatic integration and comparison pages with automated JSON-LD schema and strict Core Web Vitals budgets.',
    metrics: [
      { label: 'Monthly Organic Traffic', value: '4.2k -> 38.9k', note: '+826% in 6 months' },
      { label: 'Non-Branded SQLs / Mo', value: '18 -> 114', note: 'Tracked in HubSpot CRM' },
      { label: 'Avg. Page LCP', value: '0.9s', note: 'Next.js SSG + Edge Cache' },
    ],
  },
  {
    id: 'roas',
    tabLabel: 'Paid + AI Video ROAS',
    headline: 'US / UK Multi-Channel Demand Engine — Closed-Won Attribution',
    summary:
      'Paired LinkedIn ABM and high-intent Google Search with 36 monthly AI-assisted short-form technical explainers.',
    metrics: [
      { label: 'Blended Pipeline ROAS', value: '4.1x', note: '$45k quarterly spend' },
      { label: 'Short-Form Video Output', value: '36 / mo', note: 'Brand-locked AI + QA pipeline' },
      { label: 'Cost Per Qualified Demo', value: '-42%', note: 'Server-side conversion feedback' },
    ],
  },
];

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function GrowthDivision() {
  const [showcaseTab, setShowcaseTab] = useState<'reels' | 'carousels' | 'landing'>('reels');
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [activeFlywheelId, setActiveFlywheelId] = useState(FLYWHEEL_LAYERS[0].id);
  const [activeSnapshotId, setActiveSnapshotId] = useState(SNAPSHOTS[0].id);
  const [openFaqId, setOpenFaqId] = useState(GROWTH_FAQS[0].id);

  const activeFlywheel =
    FLYWHEEL_LAYERS.find((l) => l.id === activeFlywheelId) ?? FLYWHEEL_LAYERS[0];
  const activeSnapshot = SNAPSHOTS.find((s) => s.id === activeSnapshotId) ?? SNAPSHOTS[0];
  const activeSlide = CAROUSEL_SLIDES[carouselIdx];

  return (
    <div className="ai-studio-page division-page">
      {/* 1. SPLIT HERO WITH ANIMATED GROWTH FUNNEL VECTOR */}
      <section className="ai-split-hero">
        <div className="container ai-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="ai-hero-copy"
          >
            <div className="pill-eyebrow">
              <span className="eyebrow-dot" style={{ background: '#f59e0b' }} aria-hidden="true" />
              <span>ANORAYA GROWTH &bull; SOCIAL ENGINES, PSEO &amp; REVENUE</span>
            </div>

            <h1 className="ai-hero-title">
              Compounding Organic Traffic &amp;{' '}
              <span style={{ color: '#f59e0b' }}>Attributable B2B Pipeline</span>
            </h1>

            <p className="ai-hero-subtitle">
              We treat growth as an engineering discipline—combining high-retention short-form
              video engines, programmatic SEO architectures, and performance marketing wired
              directly into your CRM revenue telemetry.
            </p>

            <div className="ai-hero-actions">
              <Link to="/contact?intent=strategy-call&division=growth" className="btn btn-primary">
                <span>Book a Free Growth &amp; Funnel Audit</span>
                <ArrowRight size={17} />
              </Link>
              <a href="#creative-showcase" className="btn btn-outline">
                <span>Explore Creative Showcase</span>
                <ChevronRight size={17} />
              </a>
            </div>

            <div className="ai-hero-kpis">
              {GROWTH_KPIS.map((kpi) => (
                <div key={kpi.label} className="ai-kpi-item">
                  <span className="ai-kpi-val" style={{ color: '#f59e0b' }}>{kpi.value}</span>
                  <span className="ai-kpi-lbl">{kpi.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="ai-hero-visual"
          >
            <div className="ai-vector-frame">
              <div className="ai-float-badge top-left">
                <span className="ai-float-dot" style={{ background: '#f59e0b' }} aria-hidden="true" />
                <span>CRM Attribution Synced</span>
              </div>

              <svg
                viewBox="0 0 420 350"
                className="ai-hero-svg"
                role="img"
                aria-label="Anoraya Growth compounding revenue curve vector"
              >
                <defs>
                  <linearGradient id="growthGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#d97706" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                  <linearGradient id="growthFill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <g opacity="0.2" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 6">
                  <line x1="40" y1="80" x2="380" y2="80" />
                  <line x1="40" y1="145" x2="380" y2="145" />
                  <line x1="40" y1="210" x2="380" y2="210" />
                  <line x1="40" y1="275" x2="380" y2="275" />
                </g>

                <path
                  d="M50 265 C110 260, 150 220, 200 190 C250 160, 300 110, 370 72 L370 275 L50 275 Z"
                  fill="url(#growthFill)"
                />

                <motion.path
                  d="M50 265 C110 260, 150 220, 200 190 C250 160, 300 110, 370 72"
                  fill="none"
                  stroke="url(#growthGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.15 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                />

                <circle cx="200" cy="190" r="6" fill="#f59e0b" className="ai-svg-pulse" />
                <circle cx="370" cy="72" r="7" fill="#fbbf24" className="ai-svg-pulse" />

                {[
                  { x: 46, y: 52, label: 'pSEO +826%' },
                  { x: 162, y: 52, label: 'AI VIDEO' },
                  { x: 282, y: 294, label: '4.1x ROAS' },
                ].map((b) => (
                  <g key={b.label}>
                    <rect
                      x={b.x}
                      y={b.y}
                      width="94"
                      height="30"
                      rx="8"
                      fill="#0b1120"
                      stroke="#f59e0b"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                    />
                    <text
                      x={b.x + 47}
                      y={b.y + 19}
                      textAnchor="middle"
                      fill="#fbbf24"
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {b.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="ai-float-badge bottom-right">
                <span>Reels &bull; pSEO &bull; CRO</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE GROWTH & SOCIAL MEDIA PILLARS (4-CARD GRID) */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f59e0b' }}>
              <TrendingUp size={14} /> CORE GROWTH &amp; SOCIAL MEDIA PILLARS
            </span>
            <h2 className="section-title">Full-Funnel Acquisition &amp; Content Engines</h2>
            <p className="section-subtitle">
              Four integrated growth pillars connecting short-form social reach and programmatic SEO
              directly to CRM-attributed revenue.
            </p>
          </div>

          <div className="cap-grid-2">
            {GROWTH_PILLARS.map(({ icon: Icon, title, summary, tech }, idx) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="sol-card sec-pillar-card div-spotlight-card accent-amber"
                onMouseMove={handleSpotlightMove}
              >
                <div className="sec-pillar-head">
                  <span
                    className="trust-pillar-icon"
                    style={{ color: '#f59e0b', background: 'rgba(245,158,11,0.14)', flexShrink: 0 }}
                  >
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p className="sec-pillar-summary">{summary}</p>
                  </div>
                </div>

                <div className="sec-pillar-tech-row">
                  {tech.map((t) => (
                    <span key={t} className="growth-amber-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LIVE CREATIVE & SOCIAL MEDIA SHOWCASE (3-TAB GALLERY) */}
      <section id="creative-showcase" className="section">
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f59e0b' }}>
              <Film size={14} /> LIVE CREATIVE &amp; SOCIAL MEDIA SHOWCASE
            </span>
            <h2 className="section-title">Visual Polish &amp; Engagement Mechanics</h2>
          </div>

          <div className="sol-card saas-demo-shell">
            <div className="saas-demo-tabs" role="tablist" aria-label="Creative Showcase Tabs">
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === 'reels'}
                onClick={() => setShowcaseTab('reels')}
                className={`saas-demo-tab${showcaseTab === 'reels' ? ' active' : ''}`}
                style={showcaseTab === 'reels' ? { background: 'linear-gradient(135deg, #d97706, #f59e0b)' } : undefined}
              >
                <Film size={16} />
                <span>Tab 1 — Viral Short-Form Video &amp; Reels</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === 'carousels'}
                onClick={() => setShowcaseTab('carousels')}
                className={`saas-demo-tab${showcaseTab === 'carousels' ? ' active' : ''}`}
                style={showcaseTab === 'carousels' ? { background: 'linear-gradient(135deg, #d97706, #f59e0b)' } : undefined}
              >
                <Layers size={16} />
                <span>Tab 2 — Brand Carousels &amp; Automated Visuals</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === 'landing'}
                onClick={() => setShowcaseTab('landing')}
                className={`saas-demo-tab${showcaseTab === 'landing' ? ' active' : ''}`}
                style={showcaseTab === 'landing' ? { background: 'linear-gradient(135deg, #d97706, #f59e0b)' } : undefined}
              >
                <Target size={16} />
                <span>Tab 3 — High-Converting Landing Pages &amp; Ad Creatives</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              {showcaseTab === 'reels' && (
                <motion.div
                  key="reels-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="growth-reels-grid"
                >
                  {REELS_SHOWCASE.map((reel) => (
                    <div key={reel.id} className="growth-reel-card">
                      <div className="growth-reel-frame">
                        <span className="growth-amber-chip" style={{ alignSelf: 'flex-start' }}>
                          {reel.format}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fbbf24' }}>
                          <Play size={18} />
                          <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>9:16 Vertical Preview</span>
                        </div>
                        <strong style={{ fontSize: '0.96rem', lineHeight: 1.35 }}>{reel.title}</strong>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
                        <strong>Hook Mechanics:</strong> {reel.hook}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: '#fbbf24' }}>
                        <span>{reel.retention}</span>
                        <span>{reel.metric}</span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {showcaseTab === 'carousels' && (
                <motion.div
                  key="carousels-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="growth-carousel-stage"
                >
                  <div className="growth-carousel-slide" aria-live="polite">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#fbbf24' }}>
                        {activeSlide.slide}
                      </span>
                      <span className="growth-amber-chip">{activeSlide.tag}</span>
                    </div>
                    <div>
                      <h3 style={{ color: '#ffffff', margin: '0 0 0.5rem' }}>{activeSlide.headline}</h3>
                      <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
                        {activeSlide.body}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.6rem' }}>
                      <button
                        type="button"
                        className="saas-quick-query-btn"
                        onClick={() =>
                          setCarouselIdx((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)
                        }
                      >
                        <ChevronLeft size={14} style={{ verticalAlign: 'middle' }} /> Prev Slide
                      </button>
                      <button
                        type="button"
                        className="saas-quick-query-btn"
                        onClick={() => setCarouselIdx((prev) => (prev + 1) % CAROUSEL_SLIDES.length)}
                      >
                        Next Slide <ChevronRight size={14} style={{ verticalAlign: 'middle' }} />
                      </button>
                    </div>
                  </div>

                  <div className="saas-bp-widget">
                    <span className="saas-bp-widget-title" style={{ color: '#f59e0b' }}>
                      Automated Daily Data-Card Template
                    </span>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Our Python + Canvas pipeline ingests daily market, SaaS, or product metrics and
                      renders brand-consistent Instagram &amp; LinkedIn carousels automatically.
                    </p>
                    <div className="saas-apikey-display" style={{ borderColor: 'rgba(245,158,11,0.3)', color: '#fbbf24' }}>
                      <span>OUTPUT: 1080x1350 PNG + PDF Deck</span>
                      <span>12 Decks / Mo</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {showcaseTab === 'landing' && (
                <motion.div
                  key="landing-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="growth-teardown-grid"
                >
                  <div className="growth-teardown-card">
                    <span className="mono-badge" style={{ color: '#94a3b8' }}>BEFORE • GENERIC HERO</span>
                    <h3 style={{ margin: 0 }}>1.4% Visitor-to-Demo Conversion</h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      Vague headline, buried CTA, no interactive proof, and slow 3.4s mobile load
                      causing 68% bounce rate on paid social clicks.
                    </p>
                  </div>
                  <div className="growth-teardown-card" style={{ borderColor: 'rgba(245, 158, 11, 0.45)' }}>
                    <span className="mono-badge" style={{ color: '#f59e0b' }}>AFTER • ANORAYA CRO REDESIGN</span>
                    <h3 style={{ margin: 0, color: '#fbbf24' }}>4.8% Visitor-to-Demo Conversion (+3.4x Lift)</h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      Outcome-driven headline, interactive ROI calculator above the fold, 0.9s LCP,
                      and direct calendar + WhatsApp capture.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. THE "CONTENT-TO-REVENUE" GROWTH FLYWHEEL DIAGRAM */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="sol-card zt-arch-card">
            <div className="arch-header">
              <div>
                <span className="mono-badge" style={{ color: '#f59e0b' }}>
                  &ldquo;CONTENT-TO-REVENUE&rdquo; FLYWHEEL
                </span>
                <h3>Connecting Social Reach Directly to Closed Revenue</h3>
                <p>
                  Click any layer in the flywheel diagram to inspect how top-of-funnel attention
                  converts into CRM-attributed pipeline.
                </p>
              </div>
            </div>

            <div className="zt-arch-layout">
              <div className="saas-svg-wrap" style={{ borderColor: 'rgba(245, 158, 11, 0.28)' }}>
                <svg
                  viewBox="0 0 520 344"
                  className="zt-svg"
                  role="region"
                  aria-label="Content-to-Revenue Growth Flywheel Diagram"
                >
                  <defs>
                    <linearGradient id="flywheelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#92400e" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#d97706" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>

                  {[82, 162, 242].map((lineY) => (
                    <g key={lineY}>
                      <line
                        x1="260"
                        y1={lineY}
                        x2="260"
                        y2={lineY + 18}
                        stroke="#f59e0b"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        className="ai-svg-dash"
                      />
                    </g>
                  ))}

                  {FLYWHEEL_LAYERS.map((node) => {
                    const isActive = node.id === activeFlywheel.id;
                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isActive}
                        aria-label={`Inspect ${node.title}`}
                        className="zt-node-btn"
                        onClick={() => setActiveFlywheelId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveFlywheelId(node.id);
                          }
                        }}
                      >
                        <rect
                          x="22"
                          y={node.y}
                          width="476"
                          height="58"
                          rx="12"
                          className="zt-node-box"
                          fill={isActive ? 'url(#flywheelGrad)' : '#0f172a'}
                          stroke={isActive ? '#fbbf24' : '#1e293b'}
                          strokeWidth={isActive ? '2' : '1.25'}
                        />
                        <text
                          x="42"
                          y={node.y + 22}
                          fill={isActive ? '#fef3c7' : '#f59e0b'}
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          {node.layer}
                        </text>
                        <text
                          x="42"
                          y={node.y + 42}
                          fill="#f8fafc"
                          fontSize="13.5"
                          fontFamily="system-ui, sans-serif"
                          fontWeight="700"
                        >
                          {node.title}
                        </text>
                        <text
                          x="478"
                          y={node.y + 34}
                          textAnchor="end"
                          fill={isActive ? '#fef3c7' : '#94a3b8'}
                          fontSize="11"
                          fontFamily="monospace"
                        >
                          {node.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="zt-detail-panel" aria-live="polite">
                <div>
                  <span className="arch-detail-stage" style={{ color: '#f59e0b' }}>
                    {activeFlywheel.layer}
                  </span>
                  <h4 style={{ marginTop: '0.35rem' }}>{activeFlywheel.title}</h4>
                  <p style={{ marginTop: '0.5rem' }}>{activeFlywheel.summary}</p>
                </div>

                <ul className="sec-pillar-list">
                  {activeFlywheel.bullets.map((b) => (
                    <li key={b}>
                      <CheckCircle2 size={15} style={{ color: '#f59e0b' }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="saas-control-box" style={{ background: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.28)' }}>
                  <div className="zt-control-label" style={{ color: '#fbbf24' }}>
                    <TrendingUp size={14} />
                    <span>TARGET BENCHMARK</span>
                  </div>
                  <p style={{ fontSize: '0.86rem', margin: 0 }}>{activeFlywheel.kpi}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE ANALYTICS SNAPSHOTS */}
      <section id="growth-snapshots" className="section">
        <div className="container">
          <div className="sol-card sandbox-card">
            <div className="arch-header">
              <div>
                <span className="mono-badge" style={{ color: '#f59e0b' }}>
                  LIVE ANALYTICS SNAPSHOTS
                </span>
                <h3>Programmatic SEO &amp; Paid Pipeline Telemetry</h3>
              </div>
            </div>

            <div className="snapshot-tabs" role="tablist" aria-label="Growth Analytics Snapshots">
              {SNAPSHOTS.map((snap) => (
                <button
                  key={snap.id}
                  type="button"
                  role="tab"
                  aria-selected={snap.id === activeSnapshot.id}
                  onClick={() => setActiveSnapshotId(snap.id)}
                  className={`ai-tab-btn${snap.id === activeSnapshot.id ? ' active' : ''}`}
                  style={snap.id === activeSnapshot.id ? { background: 'linear-gradient(135deg, #d97706, #f59e0b)' } : undefined}
                >
                  {snap.tabLabel}
                </button>
              ))}
            </div>

            <div className="snapshot-metrics-grid" aria-live="polite">
              {activeSnapshot.metrics.map((m) => (
                <div key={m.label} className="snapshot-metric-card">
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{m.label}</div>
                  <div className="snapshot-metric-value">{m.value}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{m.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRODUCTIZED GROWTH & SOCIAL MEDIA PACKAGES */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f59e0b' }}>
              PRODUCTIZED GROWTH PACKAGES
            </span>
            <h2 className="section-title">Structured Retainers &amp; 90-Day Sprints</h2>
          </div>

          <div className="sec-packages-grid">
            {GROWTH_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="sol-card sec-package-card div-spotlight-card accent-amber"
                style={pkg.featured ? { borderColor: 'rgba(245, 158, 11, 0.5)' } : undefined}
                onMouseMove={handleSpotlightMove}
              >
                <div className="sec-package-top">
                  <span className="mono-badge" style={{ color: '#f59e0b' }}>{pkg.badge}</span>
                  <span
                    className="sec-package-duration"
                    style={{ background: 'rgba(245, 158, 11, 0.14)', color: '#fbbf24' }}
                  >
                    {pkg.duration}
                  </span>
                </div>

                <div>
                  <h3>{pkg.title}</h3>
                  <p className="sec-package-desc" style={{ marginTop: '0.45rem' }}>
                    {pkg.description}
                  </p>
                </div>

                <div>
                  <div className="sec-pillar-section-label" style={{ color: '#f59e0b' }}>
                    INCLUDED SCOPE
                  </div>
                  <ul className="sec-pillar-list">
                    {pkg.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} style={{ color: '#f59e0b' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sec-package-cta">
                  <Link
                    to={`/contact?intent=strategy-call&division=growth&package=${pkg.id}`}
                    className={`btn ${pkg.featured ? 'btn-primary' : 'btn-outline'}`}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AUTOMATED CONTENT & MARKETING STACK */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="mono-badge" style={{ color: '#f59e0b' }}>
              AUTOMATED CONTENT &amp; MARKETING STACK
            </span>
            <h2 className="section-title">Speed &amp; Creative Volume Tooling</h2>
          </div>

          <div className="saas-stack-rows">
            {MARKETING_STACK_ROWS.map((row) => (
              <div
                key={row.category}
                className="sol-card saas-stack-row div-spotlight-card accent-amber"
                onMouseMove={handleSpotlightMove}
              >
                <div className="saas-stack-row-label" style={{ color: '#fbbf24' }}>
                  {row.category}
                </div>
                <div className="saas-stack-pills">
                  {row.items.map((item) => (
                    <span key={item} className="saas-stack-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GROWTH & SOCIAL MEDIA CASE STUDIES */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header">
            <span className="mono-badge" style={{ color: '#f59e0b' }}>
              GROWTH &amp; SOCIAL MEDIA CASE STUDIES
            </span>
            <h2 className="section-title">Baseline &rarr; Execution &rarr; Revenue</h2>
          </div>

          <div className="saas-cases-grid-3">
            {GROWTH_CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="sol-card case-card div-spotlight-card accent-amber"
                onMouseMove={handleSpotlightMove}
              >
                <span className="mono-badge" style={{ color: '#f59e0b' }}>{cs.badge}</span>
                <h3>{cs.title}</h3>
                <div>
                  <div className="case-block-label">BASELINE</div>
                  <p>{cs.baseline}</p>
                </div>
                <div>
                  <div className="case-block-label">EXECUTION</div>
                  <p>{cs.execution}</p>
                </div>
                <div className="case-roi-row">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="case-roi-val" style={{ color: '#fbbf24' }}>{m.value}</div>
                      <div className="case-roi-label">{m.label}</div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TRANSPARENT REPORTING & BRAND GOVERNANCE */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f59e0b' }}>
              TRANSPARENT REPORTING &amp; GOVERNANCE
            </span>
            <h2 className="section-title">Zero Vanity Metrics, Full Account Ownership</h2>
          </div>

          <div className="cap-grid-3">
            {GOVERNANCE_PILLARS.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="sol-card cap-card div-spotlight-card accent-amber"
                onMouseMove={handleSpotlightMove}
              >
                <span
                  className="trust-pillar-icon"
                  style={{ color: '#f59e0b', background: 'rgba(245,158,11,0.14)' }}
                >
                  <Icon size={20} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GROWTH FAQ & FINAL CONVERSION BLOCK */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge" style={{ color: '#f59e0b' }}>GROWTH FAQ</span>
            <h2 className="section-title">Social Engines, SEO &amp; Attribution Answers</h2>
          </div>

          <div className="sec-faq-list">
            {GROWTH_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="sec-faq-item">
                  <button
                    type="button"
                    className="sec-faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={17}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && <div className="sec-faq-answer">{faq.answer}</div>}
                </div>
              );
            })}
          </div>

          <div className="sol-card sec-cta-box" style={{ borderColor: 'rgba(245, 158, 11, 0.35)' }}>
            <span className="mono-badge" style={{ color: '#f59e0b' }}>
              GROWTH &amp; FUNNEL AUDIT
            </span>
            <h3>Ready to turn your social presence and website into a predictable revenue engine?</h3>
            <p className="section-subtitle" style={{ margin: 0 }}>
              Book a free Growth &amp; Funnel Audit or request a custom content, SEO, and paid
              attribution roadmap for your brand.
            </p>
            <div className="sec-cta-actions">
              <Link
                to="/contact?intent=strategy-call&division=growth"
                className="btn btn-primary"
              >
                <span>Book a Free Growth &amp; Funnel Audit</span>
                <ArrowRight size={17} />
              </Link>
              <Link
                to="/contact?intent=growth-audit&division=growth"
                className="btn btn-outline"
              >
                <span>Request Content &amp; SEO Roadmap</span>
                <ChevronRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
