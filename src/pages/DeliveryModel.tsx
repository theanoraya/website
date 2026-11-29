import EngagementCalculator from '../components/EngagementCalculator';
import GlobalTrustAssurance from '../components/GlobalTrustAssurance';
import './DivisionPages.css';

const DELIVERY_STEPS = [
  {
    step: 'PHASE 01',
    title: 'Mutual NDA & Architecture Scoping',
    detail:
      'We execute a Mutual NDA before reviewing repositories, cloud IAM, or product specs—delivering a written SOW with milestone acceptance criteria.',
  },
  {
    step: 'PHASE 02',
    title: 'Day-1 Client Repo & Cloud Provisioning',
    detail:
      'All codebases, Terraform states, and CI/CD runners are provisioned directly inside your GitHub/GitLab org and AWS/GCP accounts.',
  },
  {
    step: 'PHASE 03',
    title: 'Bi-Weekly Sprints & 4+ Hr Daily Overlap',
    detail:
      'Dedicated pods embed in your Slack and Jira with guaranteed overlap across US (EST/PST), UK/EU (GMT/CET), and MENA (GST).',
  },
  {
    step: 'PHASE 04',
    title: 'Security Gate, Handover & SLA',
    detail:
      'Every release passes automated SAST/DAST and test gates prior to milestone sign-off, followed by full documentation or ongoing SLA.',
  },
];

export default function DeliveryModel() {
  return (
    <div className="division-page">
      <section className="division-hero">
        <div className="container division-hero-inner">
          <span className="mono-badge">HOW WE WORK &bull; GOVERNANCE &amp; DELIVERY MODEL</span>
          <h1>Predictable Cross-Border Execution Governed by Engineering SLAs.</h1>
          <p className="division-hero-sub">
            From Mutual NDA and Day-1 repository sovereignty to milestone-linked billing, our
            delivery model is built for international CTOs, CISOs, and procurement teams.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cap-grid-2">
            {DELIVERY_STEPS.map((item) => (
              <article key={item.step} className="sol-card cap-card">
                <span className="mono-badge">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header center">
            <span className="mono-badge">MODEL SELECTOR</span>
            <h2 className="section-title">Compare Engagement Structures</h2>
          </div>
          <EngagementCalculator />
        </div>
      </section>

      <GlobalTrustAssurance />
    </div>
  );
}

