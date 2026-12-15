import { createInterface } from 'node:readline/promises';
import { execFileSync } from 'node:child_process';
import { messages, routes, site, writeSite } from './site.mjs';
import { inspect, publish } from './publish.mjs';

const help = `cloudflare preview                         Open the local gallery
cloudflare publish [--all] [--dry-run]     Publish standard outage pages
cloudflare maint [--dry-run]               Ask for a notice and duration
cloudflare offline [--dry-run]             Alias for maint
cloudflare check [--all]                   Check access without uploading
cloudflare -? | -h | --help                Show this help

Publishing replaces the Pages site and refreshes the zone's 500 error template.
--all updates all seven zone templates. No command takes the origin offline.
--dry-run writes previews under .local/preview without contacting Cloudflare.`;

let terminal, lines;
async function ask(prompt) {
  terminal ??= createInterface({ input: process.stdin, output: process.stdout });
  lines ??= terminal[Symbol.asyncIterator]();
  process.stdout.write(prompt);
  const line = await lines.next();
  if (line.done) throw new Error('Cancelled.');
  return line.value.trim();
}

async function notice() {
  const reason = await ask('What is happening? (public message) ');
  if (!reason || reason.length > 400 || reason.includes('::'))
    throw new Error('Enter 1 to 400 characters without Cloudflare placeholders.');
  const input = await ask('How long? (minutes, e.g. 30, 45m or 2h) ');
  const match = /^(\d+)\s*(m|h)?$/i.exec(input);
  const minutes = match && Number(match[1]) * (match[2]?.toLowerCase() === 'h' ? 60 : 1);
  if (!minutes || !Number.isSafeInteger(minutes) || minutes > 10080)
    throw new Error('Enter a duration from one minute to seven days.');
  const until = Date.now() + minutes * 60000;
  console.log(reason + '\nEstimated return: ' + new Date(until).toLocaleString('en-AU', { timeZone: 'Australia/Perth' }) + ' AWST');
  return { reason, until };
}

async function main([command, ...flags]) {
  if (!command || command === 'help' || [command, ...flags].some(arg => ['-?', '-h', '--help'].includes(arg)))
    return console.log(help);
  if (command === 'offline' || command === 'maintenance') command = 'maint';
  const dryRun = flags.includes('--dry-run');
  const all = flags.includes('--all');
  if (!['preview', 'check', 'publish', 'maint'].includes(command) ||
      flags.some(flag => !['--dry-run', '--all'].includes(flag)) ||
      (command === 'preview' && flags.length) || (command === 'maint' && all) ||
      (command === 'check' && dryRun)) throw new Error(help);
  if (command === 'preview') return execFileSync('open', ['index.html']);
  const keys = all ? routes.filter(key => messages[key].id) : ['500'];
  if (command === 'check') return inspect(keys);
  const maintenance = command === 'maint' ? await notice() : null;
  const pages = site(maintenance);
  if (dryRun) {
    writeSite('.local/preview', site(maintenance, true));
    writeSite('.local/upload', pages);
    console.log('Validated ' + routes.length + ' pages. Would refresh: ' + keys.join(', '));
    console.log('Preview: ' + process.cwd() + '/.local/preview/index.html');
    return;
  }
  const target = await inspect(keys);
  console.log(maintenance ? 'Replace the outage message. This does not enable a maintenance rule.' :
    'Restore standard outage copy, replacing any maintenance notice.');
  if (await ask('Type publish to deploy to production: ') !== 'publish') return console.log('Cancelled.');
  terminal.close();
  if (maintenance && maintenance.until <= Date.now()) throw new Error('The maintenance window has already passed.');
  await publish(pages, target);
}

main(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
}).finally(() => terminal?.close());
