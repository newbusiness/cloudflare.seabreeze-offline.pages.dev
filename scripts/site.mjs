import { copyFileSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import content from '../pages/messages.js';
import renderPage from '../pages/render.js';
import coast from '../assets/coast.js';

export const { messages, routes } = content;
export const pathFor = key => key === 'offline' ? '/' : '/' + key;
const logo = 'data:image/png;base64,' + readFileSync('assets/logo.png').toString('base64');
const css = readFileSync('assets/page.css', 'utf8');
const motion = readFileSync('assets/coast.css', 'utf8');

export function site(maintenance, preview = false) {
  const pages = {};
  for (const key of routes) {
    const page = messages[key];
    const styles = '<style>' + css + (page.token === 'CAPTCHA_BOX' ? '' : motion) + '</style>';
    const html = renderPage(key, { messages, coast, logo, styles, maintenance, preview });
    const tokens = html.match(/::[A-Z0-9_]+::/g) ?? [];
    const expected = preview || !page.id ? [] : ['::' + (page.token || 'RAY_ID') + '::'];
    if (tokens.join() !== expected.join() || Buffer.byteLength(html) > 1500000)
      throw new Error('Invalid tokens or oversized page: ' + key);
    const hash = createHash('sha256').update(html).digest('hex').slice(0, 16);
    const marker = '<meta name="sb-version" content="' + hash + '">';
    pages[key] = { html: html.replace('</head>', marker + '\n</head>'), marker, hash };
  }
  return pages;
}

export function writeSite(directory, pages) {
  mkdirSync(directory, { recursive: true });
  for (const [key, page] of Object.entries(pages)) {
    writeFileSync(join(directory, key === 'offline' ? 'index.html' : key + '.html'), page.html);
  }
  // Preserve the original logo URL for older offline templates.
  copyFileSync('assets/logo.png', join(directory, 'logo.png'));
  // A real 404 prevents Pages from serving the landing page for missing templates.
  writeFileSync(join(directory, '404.html'), pages.offline.html);
}
