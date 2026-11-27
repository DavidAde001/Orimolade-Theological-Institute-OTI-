import {
  PAGE_SEO_MAP,
  SEO_CONSTANTS,
  SeoRouteKey,
  buildStructuredDataGraph,
  resolveRuntimeSiteUrl
} from '../config/seoConfig';

function upsertMetaByName(name: string, content: string) {
  let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertMetaByProperty(property: string, content: string) {
  let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaByProperty(property: string) {
  const el = document.querySelector(`meta[property="${property}"]`);
  if (el) el.remove();
}

function upsertCanonical(href: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function removeCanonical() {
  const link = document.querySelector('link[rel="canonical"]');
  if (link) link.remove();
}

function upsertJsonLd(schemaPayload: Record<string, unknown>) {
  const scriptId = 'oti-structured-data';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaPayload);
}

export function applyRouteSeoMetadata(routeKey: SeoRouteKey) {
  if (typeof document === 'undefined') return;

  const meta = PAGE_SEO_MAP[routeKey] || PAGE_SEO_MAP.home;
  const baseUrl = resolveRuntimeSiteUrl();
  const canonicalUrl = baseUrl ? `${baseUrl}${meta.path === '/' ? '/' : meta.path}` : null;
  const ogImageUrl = baseUrl ? `${baseUrl}${SEO_CONSTANTS.ogImagePath}` : SEO_CONSTANTS.ogImagePath;

  document.title = meta.title;
  document.documentElement.lang = SEO_CONSTANTS.language;

  upsertMetaByName('description', meta.description);
  upsertMetaByName('keywords', meta.keywords);
  upsertMetaByName('author', SEO_CONSTANTS.author);
  upsertMetaByName('robots', meta.robots);

  if (canonicalUrl) {
    upsertCanonical(canonicalUrl);
    upsertMetaByProperty('og:url', canonicalUrl);
  } else {
    removeCanonical();
    removeMetaByProperty('og:url');
  }

  // Open Graph
  upsertMetaByProperty('og:title', meta.title);
  upsertMetaByProperty('og:description', meta.description);
  upsertMetaByProperty('og:image', ogImageUrl);
  upsertMetaByProperty('og:image:alt', SEO_CONSTANTS.ogImageAlt);
  upsertMetaByProperty('og:image:width', String(SEO_CONSTANTS.ogImageWidth));
  upsertMetaByProperty('og:image:height', String(SEO_CONSTANTS.ogImageHeight));
  upsertMetaByProperty('og:type', 'website');
  upsertMetaByProperty('og:site_name', SEO_CONSTANTS.brandName);
  upsertMetaByProperty('og:locale', SEO_CONSTANTS.locale);

  // Twitter / X Card
  upsertMetaByName('twitter:card', 'summary_large_image');
  upsertMetaByName('twitter:title', meta.title);
  upsertMetaByName('twitter:description', meta.description);
  upsertMetaByName('twitter:image', ogImageUrl);
  upsertMetaByName('twitter:image:alt', SEO_CONSTANTS.ogImageAlt);

  // Schema.org Structured Data
  const graph = buildStructuredDataGraph(routeKey, baseUrl);
  upsertJsonLd(graph);
}
