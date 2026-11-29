import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Contact from './Contact';

function fillRequiredFields() {
  fireEvent.change(screen.getByLabelText(/Full Name/i), {
    target: { value: 'Aarav Sharma' },
  });
  fireEvent.change(screen.getByLabelText(/Work Email/i), {
    target: { value: 'aarav@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/Project Brief/i), {
    target: { value: 'Need a custom enterprise portal with SSO.' },
  });
}

describe('Contact Web3Forms submission', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('submits inquiry payload to Web3Forms and shows success state', async () => {
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', 'test-web3forms-key');
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, message: 'Email sent' }),
    } as Response);

    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>
    );

    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/i }));

    await waitFor(() => {
      expect(screen.getByText(/Inquiry Received/i)).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.web3forms.com/submit',
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      })
    );

    const requestInit = fetchMock.mock.calls[0][1] as RequestInit;
    const payload = JSON.parse(requestInit.body as string);
    expect(payload).toMatchObject({
      access_key: 'test-web3forms-key',
      name: 'Aarav Sharma',
      email: 'aarav@example.com',
      message: 'Need a custom enterprise portal with SSO.',
      botcheck: false,
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Another Inquiry/i }));
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('');
  });

  it('shows an error alert when Web3Forms returns failure', async () => {
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', 'test-web3forms-key');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      json: async () => ({ success: false, message: 'Invalid access key' }),
    } as Response);

    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>
    );

    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Invalid access key');
    });
    expect(screen.queryByText(/Inquiry Received/i)).not.toBeInTheDocument();
  });

  it('shows a configuration error when VITE_WEB3FORMS_ACCESS_KEY is missing', async () => {
    vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', '');
    const fetchMock = vi.spyOn(globalThis, 'fetch');

    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>
    );

    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /VITE_WEB3FORMS_ACCESS_KEY/i
      );
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('Contact GET parameter pre-selection', () => {
  it.each([
    [
      '/contact?intent=strategy-call&division=security-cloud',
      'Zero-Trust Cloud & SOC Hardening',
    ],
    [
      '/contact?intent=security-audit&division=security-cloud',
      'VAPT, Penetration Testing & Security Audits',
    ],
    [
      '/contact?intent=strategy-call&division=security-cloud&package=full-vapt',
      'VAPT, Penetration Testing & Security Audits',
    ],
    [
      '/contact?intent=strategy-call&division=software-saas',
      'Custom Software & SaaS Development',
    ],
    [
      '/contact?intent=strategy-call&division=engineering-ai',
      'AI Agents, RAG & LLM Engineering',
    ],
    [
      '/contact?intent=strategy-call&division=growth',
      'Performance Marketing, SEO & Lead Gen',
    ],
    ['/contact?product=Anoraya%20CRM', 'Anoraya CRM'],
  ])('pre-selects %s -> %s', (initialUrl, expectedValue) => {
    render(
      <MemoryRouter initialEntries={[initialUrl]}>
        <Contact />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/Product \/ Service Interest/i)).toHaveValue(expectedValue);
  });
});

