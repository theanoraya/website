import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import { ThemeProvider } from '../context/ThemeContext';
import SecurityCloud from './SecurityCloud';
import SoftwareSaaS from './SoftwareSaaS';
import CloudDevOps from './CloudDevOps';
import GrowthDivision from './GrowthDivision';

test('Security & Cloud renders interactive blueprint, VAPT checklist, and vector hero', async () => {
  render(
    <ThemeProvider>
      <MemoryRouter>
        <SecurityCloud />
      </MemoryRouter>
    </ThemeProvider>
  );

  fireEvent.click(screen.getByRole('tab', { name: /VAPT & AppSec Audits/i }));
  await waitFor(() => {
    expect(screen.getByText(/Gray-Box & Black-Box Testing/i)).toBeInTheDocument();
  });

  // Core Service Pillars
  expect(screen.getByText(/Encrypted Vaults & Secure Portals/i)).toBeInTheDocument();
  expect(screen.getByText(/Offensive Security & VAPT/i)).toBeInTheDocument();
  expect(screen.getByText(/Cloud Architecture & Migration/i)).toBeInTheDocument();
  expect(screen.getByText(/DevSecOps & 24\/7 Hardening/i)).toBeInTheDocument();

  // Interactive Vault & Zero-Trust SVG Architecture
  fireEvent.click(screen.getByRole('button', { name: /Inspect Data & Vault Layer/i }));
  expect(
    screen.getByText(/90-day automated KEK rotation with cryptographic erasure support/i),
  ).toBeInTheDocument();

  // Productized Audit & Engagement Packages
  expect(screen.getByText(/Rapid Cloud & Security Posture Audit/i)).toBeInTheDocument();
  expect(screen.getByText(/Full-Scope Application & API VAPT/i)).toBeInTheDocument();
  expect(screen.getByText(/Custom Vault \/ Infrastructure Build/i)).toBeInTheDocument();

  // Operational Trust & Data Handling Guarantees
  expect(screen.getByText(/Strict Least-Privilege Access/i)).toBeInTheDocument();
  expect(screen.getByText(/100% Credential & Key Sovereignty/i)).toBeInTheDocument();
  expect(screen.getByText(/Bilateral NDA & Legal Compliance/i)).toBeInTheDocument();

  // Technical FAQ & Conversion CTA
  fireEvent.click(
    screen.getByRole('button', {
      name: /What happens if a critical vulnerability is discovered mid-audit/i,
    }),
  );
  expect(screen.getByText(/Immediate out-of-band disclosure within 4 hours/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Encrypted Contact \(PGP\)/i }));
  expect(screen.getByText(/PGP FINGERPRINT:/i)).toBeInTheDocument();
});

test('Software & SaaS renders bento capabilities, interactive sandboxes, architecture, packages, case studies, and intake form', async () => {
  render(
    <ThemeProvider>
      <MemoryRouter>
        <SoftwareSaaS />
      </MemoryRouter>
    </ThemeProvider>
  );

  // 2. Core Engineering Capabilities (4-Card Bento Grid)
  expect(screen.getByRole('heading', { name: /Custom SaaS & Web Platforms/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Autonomous AI Agents & RAG Systems/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Cross-Platform Mobile Apps/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Enterprise APIs & Legacy Modernization/i })).toBeInTheDocument();

  // 3. Interactive Live Demos & Sandboxes
  fireEvent.click(screen.getByRole('button', { name: /Q4 Vendor Invoices & PO Ledger\.pdf/i }));
  expect(screen.getByText(/Detected 2 invoices exceeding the 5% PO variance threshold/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: /Tab 2 — Multi-Tenant SaaS Boilerplate Preview/i }));
  await waitFor(() => {
    expect(screen.getByText(/Organization Switcher/i)).toBeInTheDocument();
  });
  fireEvent.click(screen.getByRole('button', { name: /Vanguard Logistics/i }));
  expect(screen.getByText(/TENANT_ID: org_vanguard_02/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /^Viewer$/i }));
  expect(screen.getAllByText(/DENY/i).length).toBeGreaterThan(0);

  // 4. Zero-to-Scale Reference Architecture
  fireEvent.click(screen.getByRole('button', { name: /Inspect Application & AI Layer/i }));
  expect(
    screen.getByText(/Zero ungrounded LLM outputs \+ horizontal auto-scaling under burst load/i),
  ).toBeInTheDocument();

  // Blueprints Workbench
  fireEvent.click(screen.getByRole('tab', { name: /Cross-Platform Mobile/i }));
  await waitFor(() => {
    expect(screen.getByText(/60fps iOS & Android Apps/i)).toBeInTheDocument();
  });

  // 5 & 6. Productized Packages & Pre-Built Accelerators
  expect(screen.getByRole('heading', { name: /AI Agent \/ RAG Pilot/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /SaaS MVP Launchpad/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Dedicated Product Pod/i })).toBeInTheDocument();
  expect(
    screen.getByText(/Clients only pay for their unique business logic, not boilerplate setup\./i),
  ).toBeInTheDocument();

  // 7 & 8. Tech Stack & Case Studies
  expect(screen.getByText(/Production Technology Matrix/i)).toBeInTheDocument();
  expect(
    screen.getByText(/Building a High-Frequency Market & Mutual Fund Analytics Platform/i),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Deploying an Autonomous Support & Operations Agent/i),
  ).toBeInTheDocument();

  // 9. Delivery Cadence & Bottom CTA
  expect(screen.getByText(/Weekly Sprint Demos/i)).toBeInTheDocument();
  expect(screen.getByText(/Day-1 Repository Ownership/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Submit Product Brief/i })).toBeInTheDocument();
});

test('Cloud & DevSecOps renders capabilities, Code-to-Cloud pipeline, FinOps ROI estimator, tooling, case studies, FAQs, and intake', async () => {
  render(
    <ThemeProvider>
      <MemoryRouter>
        <CloudDevOps />
      </MemoryRouter>
    </ThemeProvider>
  );

  // 2. Core Cloud & DevSecOps Capabilities (4-Card Grid)
  expect(screen.getByRole('heading', { name: /Multi-Cloud Architecture & Migration/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Shift-Left CI\/CD & Supply Chain Security/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Kubernetes, Containers & Progressive Delivery/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /FinOps \(Cloud Cost Optimization\) & Observability/i })).toBeInTheDocument();

  // 3. Interactive "Code-to-Cloud" Pipeline
  fireEvent.click(screen.getByRole('tab', { name: /Infrastructure as Code \(IaC\) Gate/i }));
  await waitFor(() => {
    expect(screen.getByText(/Checkov \/ OPA Policy Gate/i)).toBeInTheDocument();
  });

  // Existing Workbench
  fireEvent.click(screen.getByRole('tab', { name: /Terraform & Multi-Cloud/i }));
  await waitFor(() => {
    expect(screen.getByText(/Zero Click-Ops Cloud Environments/i)).toBeInTheDocument();
  });

  // 4 & 5. Productized Engagements & FinOps ROI Estimator + Grafana Preview
  expect(screen.getByRole('heading', { name: /Cloud FinOps & Architecture Teardown/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Zero-Touch DevSecOps Pipeline Setup/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Managed Platform Engineering & 24\/7 SRE/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Daily \/ Multi-Deploy/i }));
  expect(screen.getByText(/620 hrs/i)).toBeInTheDocument();
  expect(screen.getByText(/GRAFANA \/\/ PROD-EKS-CLUSTER-01/i)).toBeInTheDocument();

  // 6, 7 & 8. Tooling Matrix, Case Studies & Governance
  expect(screen.getByRole('heading', { name: /Infrastructure & DevSecOps Tooling Matrix/i })).toBeInTheDocument();
  expect(screen.getByText(/Architecting a Sub-100ms Hybrid Cloud & Redis Caching Layer/i)).toBeInTheDocument();
  expect(screen.getByText(/No Vendor or Agency Lock-In/i)).toBeInTheDocument();

  // 9. FAQ & Bottom CTA
  fireEvent.click(
    screen.getByRole('button', { name: /What happens if a deployment causes an error spike\?/i }),
  );
  expect(screen.getByText(/Automated canary rollback reverts traffic within seconds/i)).toBeInTheDocument();

  expect(screen.getByRole('link', { name: /Request FinOps & IaC Audit/i })).toBeInTheDocument();
});

test('Growth division renders pillars, creative showcase, flywheel, snapshots, packages, case studies, FAQs, and intake', async () => {
  render(
    <ThemeProvider>
      <MemoryRouter>
        <GrowthDivision />
      </MemoryRouter>
    </ThemeProvider>
  );

  // 2. Core Growth & Social Media Pillars
  expect(
    screen.getByRole('heading', { name: /Social Media Engines & Short-Form Video Production/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Programmatic SEO & Organic Search Dominance/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Performance Marketing & Paid Acquisition/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /B2B Outbound & Conversion Rate Optimization \(CRO\)/i }),
  ).toBeInTheDocument();

  // 3. Live Creative & Social Media Showcase
  fireEvent.click(screen.getByRole('tab', { name: /Tab 2 — Brand Carousels & Automated Visuals/i }));
  await waitFor(() => {
    expect(screen.getByText(/SLIDE 01 \/ 04/i)).toBeInTheDocument();
  });
  fireEvent.click(screen.getByRole('button', { name: /Next Slide/i }));
  expect(screen.getByText(/SLIDE 02 \/ 04/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: /Tab 3 — High-Converting Landing Pages/i }));
  await waitFor(() => {
    expect(screen.getByText(/4\.8% Visitor-to-Demo Conversion/i)).toBeInTheDocument();
  });

  // 4. Content-to-Revenue Flywheel Diagram
  fireEvent.click(screen.getByRole('button', { name: /Inspect Revenue Attribution/i }));
  expect(
    screen.getByText(/Live CRM & GA4 dashboard tracking exact Cost Per Lead/i),
  ).toBeInTheDocument();

  // Live Analytics Snapshots
  fireEvent.click(screen.getByRole('tab', { name: /Paid \+ AI Video ROAS/i }));
  expect(screen.getAllByText(/4\.1x/i).length).toBeGreaterThan(0);

  // 5, 6, 7 & 8. Packages, Stack, Case Studies & Governance
  expect(
    screen.getByRole('heading', { name: /Social Media & Short-Form Content Engine/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Search & Technical SEO Accelerator/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Full-Stack Revenue Pod/i })).toBeInTheDocument();
  expect(
    screen.getByText(/Scaling Financial & Educational Short-Form Channels to 1M\+ Organic Views/i),
  ).toBeInTheDocument();
  expect(screen.getByText(/No Vanity Metric Fluff/i)).toBeInTheDocument();

  // 9. FAQ & Bottom CTA
  fireEvent.click(
    screen.getByRole('button', {
      name: /How quickly can we expect results from Social Media vs\. SEO vs\. Paid Ads\?/i,
    }),
  );
  expect(screen.getByText(/Paid ads generate pipeline within 7–14 days/i)).toBeInTheDocument();

  expect(screen.getByRole('link', { name: /Request Content & SEO Roadmap/i })).toBeInTheDocument();

  // 5, 6, 7 & 8. Packages, Stack, Case Studies & Governance
  expect(
    screen.getByRole('heading', { name: /Social Media & Short-Form Content Engine/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Search & Technical SEO Accelerator/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Full-Stack Revenue Pod/i })).toBeInTheDocument();
  expect(
    screen.getByText(/Scaling Financial & Educational Short-Form Channels to 1M\+ Organic Views/i),
  ).toBeInTheDocument();
  expect(screen.getByText(/No Vanity Metric Fluff/i)).toBeInTheDocument();

  // 9. FAQ & Bottom CTA
  fireEvent.click(
    screen.getByRole('button', {
      name: /How quickly can we expect results from Social Media vs\. SEO vs\. Paid Ads\?/i,
    }),
  );
  expect(screen.getByText(/Paid ads generate pipeline within 7–14 days/i)).toBeInTheDocument();

  expect(screen.getByRole('link', { name: /Request Content & SEO Roadmap/i })).toBeInTheDocument();
});
