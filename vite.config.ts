import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {
  PAGE_SEO_MAP,
  SEO_CONSTANTS,
  SeoRouteKey,
  buildStructuredDataGraph
} from './src/config/seoConfig';

function resolveNetlifySiteUrl(): string | null {
  const candidate = process.env.URL?.trim() || '';
  if (
    candidate &&
    /^https?:\/\//i.test(candidate) &&
    !candidate.includes('localhost') &&
    !candidate.includes('127.0.0.1')
  ) {
    return candidate.replace(/\/+$/, '');
  }
  return null;
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSitemapXml(siteUrl: string): string {
  const lastMod = new Date().toISOString().split('T')[0];
  const entries: Array<{routeKey: SeoRouteKey; changefreq: string; priority: string}> = [
    {routeKey: 'home', changefreq: 'weekly', priority: '1.0'},
    {routeKey: 'programmes', changefreq: 'monthly', priority: '0.9'},
    {routeKey: 'admissions', changefreq: 'monthly', priority: '0.9'},
    {routeKey: 'about', changefreq: 'monthly', priority: '0.8'},
    {routeKey: 'history', changefreq: 'yearly', priority: '0.8'},
    {routeKey: 'contact', changefreq: 'monthly', priority: '0.8'},
    {routeKey: 'privacy', changefreq: 'yearly', priority: '0.4'}
  ];

  const urlNodes = entries
    .map(({routeKey, changefreq, priority}) => {
      const routePath = PAGE_SEO_MAP[routeKey].path;
      const loc = `${siteUrl}${routePath === '/' ? '/' : routePath}`;
      return [
        '  <url>',
        `    <loc>${escapeHtmlAttr(loc)}</loc>`,
        `    <lastmod>${lastMod}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>'
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    ''
  ].join('\n');
}

function otiSeoStaticPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'oti-seo-static-plugin',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const distRoot = path.resolve(__dirname, outDir);
      const indexPath = path.join(distRoot, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const netlifyUrl = resolveNetlifySiteUrl();
      const baseHtml = fs.readFileSync(indexPath, 'utf-8');

      const injectRouteMeta = (html: string, routeKey: SeoRouteKey): string => {
        const meta = PAGE_SEO_MAP[routeKey];
        const pageUrl = netlifyUrl
          ? `${netlifyUrl}${meta.path === '/' ? '/' : meta.path}`
          : null;
        const ogImage = netlifyUrl
          ? `${netlifyUrl}${SEO_CONSTANTS.ogImagePath}`
          : SEO_CONSTANTS.ogImagePath;
        const schemaJson = JSON.stringify(buildStructuredDataGraph(routeKey, netlifyUrl));

        let pageHtml = html;
        pageHtml = pageHtml.replace(/<link\s+rel="canonical"[\s\S]*?\/>\s*/g, '');
        pageHtml = pageHtml.replace(/<meta\s+property="og:url"[\s\S]*?\/>\s*/g, '');

        pageHtml = pageHtml.replace(
          /<title>[\s\S]*?<\/title>/,
          `<title>${escapeHtmlAttr(meta.title)}</title>`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+name="description"[\s\S]*?\/>/,
          `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+name="keywords"[\s\S]*?\/>/,
          `<meta name="keywords" content="${escapeHtmlAttr(meta.keywords)}" />`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+name="robots"[\s\S]*?\/>/,
          `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+property="og:title"[\s\S]*?\/>/,
          `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+property="og:description"[\s\S]*?\/>/,
          `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+property="og:image"[\s\S]*?\/>/,
          `<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+name="twitter:title"[\s\S]*?\/>/,
          `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+name="twitter:description"[\s\S]*?\/>/,
          `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
        );
        pageHtml = pageHtml.replace(
          /<meta\s+name="twitter:image"[\s\S]*?\/>/,
          `<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`
        );
        pageHtml = pageHtml.replace(
          /<script id="oti-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
          `<script id="oti-structured-data" type="application/ld+json">${schemaJson}</script>`
        );

        if (pageUrl && routeKey !== 'not-found') {
          const domainTags = [
            `    <link rel="canonical" href="${escapeHtmlAttr(pageUrl)}" />`,
            `    <meta property="og:url" content="${escapeHtmlAttr(pageUrl)}" />`
          ].join('\n');
          pageHtml = pageHtml.replace('</head>', `${domainTags}\n  </head>`);
        }

        return pageHtml;
      };

      // Update root index.html with full home graph (including Course nodes)
      fs.writeFileSync(indexPath, injectRouteMeta(baseHtml, 'home'), 'utf-8');

      // Pre-render static HTML entry points for every public route so crawlers & social bots get full per-page metadata immediately
      const subRoutes: SeoRouteKey[] = [
        'about',
        'programmes',
        'admissions',
        'contact',
        'history',
        'privacy'
      ];

      for (const routeKey of subRoutes) {
        const routeDir = path.join(distRoot, routeKey);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(
          path.join(routeDir, 'index.html'),
          injectRouteMeta(baseHtml, routeKey),
          'utf-8'
        );
      }

      // Generate 404.html with noindex for Netlify
      fs.writeFileSync(
        path.join(distRoot, '404.html'),
        injectRouteMeta(baseHtml, 'not-found'),
        'utf-8'
      );

      // Generate sitemap.xml and append Sitemap directive to robots.txt only when Netlify provides process.env.URL
      if (netlifyUrl) {
        fs.writeFileSync(
          path.join(distRoot, 'sitemap.xml'),
          buildSitemapXml(netlifyUrl),
          'utf-8'
        );

        const robotsPath = path.join(distRoot, 'robots.txt');
        if (fs.existsSync(robotsPath)) {
          const robotsContent = fs.readFileSync(robotsPath, 'utf-8').trimEnd();
          if (!/^Sitemap:/im.test(robotsContent)) {
            fs.writeFileSync(
              robotsPath,
              `${robotsContent}\n\nSitemap: ${netlifyUrl}/sitemap.xml\n`,
              'utf-8'
            );
          }
        }
      }
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), otiSeoStaticPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
