import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import { ThemeProvider } from '../context/ThemeContext';
import Footer from '../components/Footer';
import PrivacyPolicy from './PrivacyPolicy';
import Products from './Products';
import Services from './Services';
import TermsConditions from './TermsConditions';

test('renders enterprise software products and filters by category including cybersecurity', () => {
  render(
    <MemoryRouter>
      <Products />
    </MemoryRouter>
  );

  expect(screen.getByText('Anoraya ERP')).toBeInTheDocument();
  expect(screen.getByText('Anoraya Social Studio')).toBeInTheDocument();
  expect(screen.getByText('Anoraya AI Workspace')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: 'Cybersecurity' }));
  expect(screen.getByText('Anoraya SIEM & XDR')).toBeInTheDocument();
  expect(screen.getByText('Anoraya Vault')).toBeInTheDocument();
  expect(screen.queryByText('Anoraya ERP')).not.toBeInTheDocument();
});

test('renders services and filters by category including cybersecurity', () => {
  render(
    <MemoryRouter>
      <Services />
    </MemoryRouter>
  );

  expect(screen.getByText('AI Agents, RAG & LLM Engineering')).toBeInTheDocument();
  expect(screen.getByText('Custom Software & SaaS Development')).toBeInTheDocument();
  expect(screen.getByText('Social Media Marketing & Content Automation')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: 'Cybersecurity' }));
  expect(screen.getByText('VAPT, Penetration Testing & Security Audits')).toBeInTheDocument();
  expect(screen.queryByText('AI Agents, RAG & LLM Engineering')).not.toBeInTheDocument();
});

test('renders footer social media links and legal pages', () => {
  render(
    <ThemeProvider>
      <MemoryRouter>
        <Footer />
        <PrivacyPolicy />
        <TermsConditions />
      </MemoryRouter>
    </ThemeProvider>
  );

  expect(screen.getByRole('link', { name: /Anoraya on LinkedIn/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Anoraya on GitHub/i })).toBeInTheDocument();
  expect(screen.getAllByText(/Privacy Policy/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/Terms & Conditions/i).length).toBeGreaterThan(0);
});
