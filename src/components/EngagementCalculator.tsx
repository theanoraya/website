import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './DivisionComponents.css';

export type EngagementModel = 'fixed-mvp' | 'dedicated-pod' | 'managed-retainer';
export type TimezoneRegion = 'US-EST' | 'UK-GMT' | 'EU-CET' | 'ME-GST' | 'IN-IST';

interface EngagementSpec {
  id: EngagementModel;
  title: string;
  idealFor: string;
  teamComposition: string;
  billingCadence: string;
  ipTransfer: string;
  timeline: string;
}

const MODELS: Record<EngagementModel, EngagementSpec> = {
  'fixed-mvp': {
    id: 'fixed-mvp',
    title: 'Fixed-Scope MVP / Audit',
    idealFor: 'Defined v1 SaaS launches, RAG prototypes, or VAPT security engagements',
    teamComposition: '1 Solution Architect + 2–3 Senior Engineers + QA',
    billingCadence: 'Milestone-based (30% Kickoff / 40% UAT / 30% Production)',
    ipTransfer: 'Day-1 commits to client Git org; full transfer on milestone sign-off',
    timeline: '4 – 10 Weeks',
  },
  'dedicated-pod': {
    id: 'dedicated-pod',
    title: 'Dedicated Engineering Pod',
    idealFor: 'Multi-quarter product roadmaps, AI platform scaling, DevSecOps',
    teamComposition: '1 Tech Lead + 2–5 Specialized Engineers (Slack & Jira embedded)',
    billingCadence: 'Monthly predictable pod rate with bi-weekly sprint velocity reports',
    ipTransfer: 'Continuous daily commits directly to client repositories',
    timeline: '3 – 12+ Months',
  },
  'managed-retainer': {
    id: 'managed-retainer',
    title: 'Managed Retainer & SLA',
    idealFor: '24/7 SRE, continuous security patching, programmatic SEO & growth ops',
    teamComposition: 'Fractional Principal + On-Demand Division Specialists',
    billingCadence: 'Monthly SLA tier with guaranteed response & delivery hours',
    ipTransfer: '100% client-owned infrastructure, content, and analytics accounts',
    timeline: 'Ongoing (Quarterly Review)',
  },
};

export default function EngagementCalculator() {
  const [selectedModel, setSelectedModel] = useState<EngagementModel>('dedicated-pod');
  const [region, setRegion] = useState<TimezoneRegion>('US-EST');
  const [podSize, setPodSize] = useState<number>(3);

  const active = MODELS[selectedModel];

  return (
    <div className="sol-card engagement-calc">
      <div className="engagement-tabs" role="tablist" aria-label="Engagement models">
        {(Object.keys(MODELS) as EngagementModel[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={selectedModel === key}
            onClick={() => setSelectedModel(key)}
            className={`engagement-tab${selectedModel === key ? ' active' : ''}`}
          >
            {MODELS[key].title}
          </button>
        ))}
      </div>

      <div className="engagement-body">
        <div className="engagement-controls">
          <label className="calc-label">
            <span>Target Daily Overlap Timezone</span>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as TimezoneRegion)}
              className="calc-select"
            >
              <option value="US-EST">North America (EST / PST — 4+ hrs overlap)</option>
              <option value="UK-GMT">United Kingdom (GMT / BST — 5+ hrs overlap)</option>
              <option value="EU-CET">Continental Europe (CET — 5+ hrs overlap)</option>
              <option value="ME-GST">Middle East (GST — Full workday overlap)</option>
              <option value="IN-IST">India Enterprise (IST — Full workday overlap)</option>
            </select>
          </label>

          {selectedModel === 'dedicated-pod' && (
            <label className="calc-label">
              <span>
                Pod Capacity: <strong className="mono-highlight">{podSize} Senior Engineers</strong>
              </span>
              <input
                type="range"
                min={2}
                max={8}
                value={podSize}
                onChange={(e) => setPodSize(Number(e.target.value))}
                className="calc-range"
              />
            </label>
          )}

          <div className="calc-cta-row">
            <Link
              to={`/contact?intent=strategy-call&model=${selectedModel}&region=${region}`}
              className="btn btn-primary"
            >
              <span>Request {active.title} SOW</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <dl className="engagement-spec-box">
          <div className="spec-row">
            <dt>IDEAL FOR</dt>
            <dd>{active.idealFor}</dd>
          </div>
          <div className="spec-row">
            <dt>TEAM STRUCTURE</dt>
            <dd>
              {selectedModel === 'dedicated-pod'
                ? `1 Tech Lead + ${podSize} Specialized Engineers (Slack/Jira embedded)`
                : active.teamComposition}
            </dd>
          </div>
          <div className="spec-row">
            <dt>BILLING &amp; GOVERNANCE</dt>
            <dd>{active.billingCadence}</dd>
          </div>
          <div className="spec-row">
            <dt>IP OWNERSHIP</dt>
            <dd>{active.ipTransfer}</dd>
          </div>
          <div className="spec-row">
            <dt>TIMELINE &amp; OVERLAP</dt>
            <dd>
              {active.timeline} &bull; Guaranteed 4+ hrs/day with {region}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

