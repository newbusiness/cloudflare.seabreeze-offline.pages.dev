import { mkdtempSync, rmSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { messages, pathFor, routes, writeSite } from './site.mjs';

const account = '72433833f3def818ea83f2f0cf687749';
const project = 'seabreeze-offline';
const domain = project + '.pages.dev';
const zoneName = 'seabreeze.com.au';
const token = process.env.CLOUDFLARE_API_TOKEN;

async function api(path, data) {
  const response = await fetch('https://api.cloudflare.com/client/v4/' + path, {
    method: data ? 'PUT' : 'GET',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
    redirect: 'error', signal: AbortSignal.timeout(30000)
  });
  const result = await response.json();
  if (!response.ok || !result.success)
    throw new Error(path + ' failed (' + response.status + '): ' + result.errors?.map(e => e.message).join(', '));
  return result.result;
}

export async function inspect(keys) {
  if (!token) throw new Error('Set CLOUDFLARE_API_TOKEN for the Seabreeze account. See README.md. No upload started.');
  const info = await api('accounts/' + account + '/pages/projects/' + project);
  if (info.name !== project || info.subdomain !== domain || !info.production_branch)
    throw new Error('Could not verify the Pages project or production branch.');
  const [zone] = await api('zones?name=' + zoneName + '&account.id=' + account);
  if (zone?.name !== zoneName || zone.account?.id !== account)
    throw new Error('Could not verify the Seabreeze zone.');
  const path = 'zones/' + zone.id + '/custom_pages/';
  const current = {};
  for (const key of keys) {
    const page = messages[key];
    const config = await api(path + page.id);
    if (config.id !== page.id || !['customized', 'default'].includes(config.state))
      throw new Error('Unexpected Cloudflare configuration for ' + key);
    for (const required of config.required_tokens ?? []) {
      if (required.replaceAll(':', '') !== page.token)
        throw new Error('Unsupported Cloudflare placeholder for ' + key + ': ' + required);
    }
    current[key] = { state: config.state, url: config.url };
    console.log(page.id + ': ' + config.state + ' -> customized');
  }
  console.log('Production: ' + domain + ' (' + info.production_branch + '), zone ' + zoneName);
  return { branch: info.production_branch, path, current };
}

async function verify(key, page) {
  const url = 'https://' + domain + pathFor(key) + '?v=' + page.hash;
  for (let attempt = 0; attempt < 10; attempt++) {
    if (attempt) await delay(3000);
    try {
      const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(6000) });
      const html = await response.text();
      const tokenName = messages[key].token;
      if (response.ok && html.includes(page.marker) && (!tokenName || html.includes('::' + tokenName + '::'))) return url;
    } catch (error) {
      if (attempt === 9) throw error;
    }
  }
  throw new Error('Could not verify published page ' + url);
}

export async function publish(pages, target) {
  const dir = mkdtempSync(join(tmpdir(), 'seabreeze-pages-'));
  mkdirSync('.local', { recursive: true });
  const backup = '.local/before-' + Date.now() + '.json';
  writeFileSync(backup, JSON.stringify(target.current, null, 2), { mode: 0o600 });
  console.log('Previous zone settings saved in ' + backup);
  try {
    writeSite(dir, pages);
    execFileSync('pnpm', ['dlx', 'wrangler@4.173.1', 'pages', 'deploy', dir,
      '--project-name', project, '--branch', target.branch], {
      cwd: dir, stdio: 'inherit',
      env: { ...process.env, CLOUDFLARE_ACCOUNT_ID: account, WRANGLER_HIDE_BANNER: 'true', CI: 'true' }
    });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  const urls = {};
  await Promise.all(routes.map(async key => { urls[key] = await verify(key, pages[key]); }));
  for (const key of Object.keys(target.current)) {
    const id = messages[key].id;
    const saved = await api(target.path + id, { state: 'customized', url: urls[key] });
    if (saved.state !== 'customized' || saved.url !== urls[key])
      throw new Error('Check Cloudflare settings for ' + id);
    console.log('Updated ' + id);
  }
  console.log('Published https://' + domain + '/');
}
