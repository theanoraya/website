import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  buildStructuredData,
  DEFAULT_LOCALE,
  DEFAULT_OG_IMAGE,
  getSeoForPath,
  SITE_NAME,
  SITE_URL,
} from '../data/seoData';

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(schemas: Record<string, unknown>[]): void {
  let script = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"][data-seo-jsonld="true"]',
  );
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-jsonld', 'true');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemas);
}

/**
 * Synchronizes document title, meta tags, canonical URL, Open Graph/Twitter
 * metadata, and JSON-LD structured data for the active route.
 */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeoForPath(pathname);
    const canonicalUrl = `${SITE_URL}${seo.canonicalPath ?? seo.path}`;
    const robots = seo.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = seo.title;

    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'keywords', seo.keywords.join(', '));
    upsertMetaTag('name', 'robots', robots);
    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:type', seo.ogType ?? 'website');
    upsertMetaTag('property', 'og:site_name', SITE_NAME);
    upsertMetaTag('property', 'og:locale', DEFAULT_LOCALE);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);
    upsertMetaTag('property', 'og:image:alt', `${SITE_NAME} — Enterprise Engineering, Security & Growth`);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);
    upsertMetaTag('name', 'twitter:image:alt', `${SITE_NAME} — Enterprise Engineering, Security & Growth`);

    upsertJsonLd(buildStructuredData(seo));
  }, [pathname]);

  return null;
}

