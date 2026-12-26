import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fillTokens, planTokens } from './src/lib/plan.js';

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The inside of a JSON string, also safe within a <script> element.
const escapeJson = (text) => JSON.stringify(text).slice(1, -1).replace(/</g, '\\u003c');

/**
 * Fills the %NAME% placeholders in index.html from the CMS content in src/content, so link
 * previews and crawlers that do not run JavaScript get the same details as the rendered page.
 * %JSON_NAME% is the same value escaped for the JSON-LD block.
 */
function contentInHtml() {
  let root;
  const read = (file) => JSON.parse(readFileSync(resolve(root, 'src/content', file), 'utf8'));

  return {
    name: 'wellmart-content-in-html',
    configResolved(config) {
      root = config.root;
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const site = read('site.json');
        const tokens = planTokens(read('club/plan.json'));
        const { seo } = fillTokens(read('club/page.json'), tokens);
        const address = site.postalAddress;
        const values = {
          CLUB_TITLE: seo.title,
          CLUB_DESCRIPTION: seo.description,
          BUSINESS_DESCRIPTION: seo.businessDescription,
          FALLBACK_TEXT: seo.fallbackText,
          LEGAL_NAME: site.legalName,
          PHONE: `+${site.phone.replace(/\D/g, '')}`,
          WHATSAPP: site.whatsapp.number,
          EMAIL: site.email,
          STREET: address.street,
          LOCALITY: address.locality,
          REGION: address.region,
          POSTAL_CODE: address.postalCode,
          COUNTRY: address.country,
          FEE: tokens.fee,
        };
        return html.replace(/%(JSON_)?([A-Z_]+)%/g, (match, json, name) => {
          if (!Object.hasOwn(values, name)) return match;
          return json ? escapeJson(values[name]) : escapeHtml(values[name]);
        });
      },
    },
  };
}

/** Opens the CMS at /admin and /admin/ on the dev and preview servers, as on the live site. */
function adminRoute() {
  const rewrite = (server) => {
    server.middlewares.use((req, _res, next) => {
      if (/^\/admin\/?(\?.*)?$/.test(req.url)) req.url = '/admin/index.html';
      next();
    });
  };
  return { name: 'wellmart-admin-route', configureServer: rewrite, configurePreviewServer: rewrite };
}

export default defineConfig({
  plugins: [react(), contentInHtml(), adminRoute()],
  base: '/',
});
