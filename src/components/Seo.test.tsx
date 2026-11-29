import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, beforeEach } from 'vitest';
import Seo from './Seo';
import { ROUTE_SEO, SITE_URL } from '../data/seoData';

describe('Seo component', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    document.title = '';
  });

  it('sets home page title, meta description, canonical, social tags, and JSON-LD', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Seo />
      </MemoryRouter>,
    );

    expect(document.title).toBe(ROUTE_SEO['/'].title);
    expect(
      document.head.querySelector('meta[name="description"]')?.getAttribute('content'),
    ).toBe(ROUTE_SEO['/'].description);
    expect(
      document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toBe(`${SITE_URL}/`);
    expect(
      document.head.querySelector('meta[property="og:url"]')?.getAttribute('content'),
    ).toBe(`${SITE_URL}/`);
    expect(
      document.head.querySelector('meta[name="twitter:card"]')?.getAttribute('content'),
    ).toBe('summary_large_image');

    const jsonLdRaw = document.head.querySelector(
      'script[type="application/ld+json"][data-seo-jsonld="true"]',
    )?.textContent;
    expect(jsonLdRaw).toBeTruthy();
    const parsed = JSON.parse(jsonLdRaw!);
    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed.some((item: { '@type': string }) => item['@type'] === 'Organization')).toBe(true);
    expect(parsed.some((item: { '@type': string }) => item['@type'] === 'WebSite')).toBe(true);
  });

  it('updates head tags on division routes with Service and BreadcrumbList schemas', () => {
    const { rerender } = render(
      <MemoryRouter initialEntries={['/security-cloud']}>
        <Seo />
      </MemoryRouter>,
    );

    expect(document.title).toBe(ROUTE_SEO['/security-cloud'].title);
    expect(
      document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toBe(`${SITE_URL}/security-cloud`);
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);

    const jsonLdRaw = document.head.querySelector(
      'script[type="application/ld+json"][data-seo-jsonld="true"]',
    )?.textContent;
    const parsed = JSON.parse(jsonLdRaw!);
    expect(parsed.some((item: { '@type': string }) => item['@type'] === 'Service')).toBe(true);
    expect(parsed.some((item: { '@type': string }) => item['@type'] === 'BreadcrumbList')).toBe(true);

    rerender(
      <MemoryRouter initialEntries={['/security-cloud']}>
        <Seo />
      </MemoryRouter>,
    );
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
  });

  it('points alias route /engineering-ai canonical URL to /ai-studio', () => {
    render(
      <MemoryRouter initialEntries={['/engineering-ai']}>
        <Seo />
      </MemoryRouter>,
    );

    expect(
      document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    ).toBe(`${SITE_URL}/ai-studio`);
  });
});

