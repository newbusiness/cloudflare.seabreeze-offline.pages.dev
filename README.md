# Seabreeze Cloudflare pages

Open `index.html` directly or run `cloudflare preview` on macOS. The gallery reads
the local source files and shows example Cloudflare diagnostics. It does not
query production. Select a page and a viewport width. The coast animation uses
the Subscribe page's SVG and CSS with no app runtime. It supports pause and
reduced motion.

## Daily use

Run from any folder with Node 22+, pnpm and `$HOME/sb/cloudflare` on PATH.
From this checkout you can also run `./cloudflare`.

| Command | Effect |
| --- | --- |
| `cloudflare -?` | Show command help |
| `cloudflare preview` | Open the root gallery in the default browser |
| `cloudflare publish --dry-run` | Write local previews and exact upload files |
| `cloudflare maint --dry-run` | Rehearse a maintenance notice locally |
| `cloudflare check --all` | Read the Pages project, zone and seven current template settings |
| `cloudflare publish` | Publish the standard site and set the zone's 500 class template |
| `cloudflare publish --all` | Also replace the six other zone templates, including security challenges |
| `cloudflare maint` or `cloudflare offline` | Ask for public wording and duration, publish the site and refresh the 500 class template |

Publishing starts automatically after preflight. Maintenance asks only for
the message and duration. Use `--dry-run` to preview without uploading.
Each deployment replaces the complete Pages project. Confirm it contains only the offline site and
check any existing Git integration before pushing this repository. The repo
root is a local gallery, never the Pages output directory.

Maintenance accepts minutes (30 or 30m) or hours (2h). Use a full public
sentence. The estimated return time is shown in Perth time on /, /500 and
/maintenance. The duration starts when entered. Browsers with JavaScript
switch to generic wording when the estimate passes. Without JavaScript the
dated estimate stays visible. Run `cloudflare publish` when finished to restore
standard copy everywhere. There is no scheduled server-side change.

These commands do not take Seabreeze offline, create maintenance rules or
change response status codes. Cloudflare's standard Error Pages exclude
500, 501, 503 and 505. A planned 503 needs a separate, narrowly scoped
[Custom Error Rule](https://developers.cloudflare.com/rules/custom-errors/).
Keep API, mobile and security responses separate.

## Access and release

The launcher prefers `~/.config/seabreeze/cloudflare-offline.token` (or the same
path under `$XDG_CONFIG_HOME`). Store only the raw publishing token there with
file permissions 0600. If absent, it uses `CLOUDFLARE_API_TOKEN` from the shell.
Use Cloudflare Pages Edit for the Seabreeze account, Zone Read and Custom
Pages Edit for seabreeze.com.au. Keep credentials out of Git and shell history.
Wrangler login alone is insufficient because the command also calls the
[Custom Pages API](https://developers.cloudflare.com/api/custom-pages/account-custom-pages/methods/update/).

1. Run `cloudflare check` to verify the account, project, production branch
   and zone. Check the API token's write permissions separately.
2. Run a dry run. Inspect `.local/preview/index.html` and the individual
   HTML files in that folder. The exact files under `.local/upload` include
   literal Cloudflare tokens. A new dry run replaces these local files.
3. Publish the 500 template first. Check the dashboard preview and test
   challenge rendering before switching all seven templates.
4. The command deploys only generated files with pinned Wrangler via pnpm.
   It checks each public version marker before updating the selected zone
   URLs. Cloudflare keeps a fetched copy of each template. A Pages deployment
   alone does not refresh it.

A publish can partially succeed. The CLI saves the previous settings in
`.local/before-<timestamp>.json` and prints each successful update. On error,
check the Pages deployment and the zone's Error Pages. Retry after fixing
the cause or roll back the Pages deployment in Cloudflare, then restore
the saved default/custom URLs and fetch the custom pages again.
If uploads succeed but zone updates fail, the previous templates can
remain active. Treat dry runs and backups as local operational data.

## Editing

- `pages/messages.js` contains copy, routes and Cloudflare identifiers.
- `pages/render.js` is shared by the local gallery and the static HTML publisher.
- `assets/page.css`, `assets/logo.png`, `assets/coast.js` and `assets/coast.css`
  provide the standalone design. The public pages inline these assets.
- `offline/original.html` preserves the previous design for reference.
- `scripts/` contains the CLI, static page renderer and deployment logic.

Use / for people visiting the offline site directly. Cloudflare uses /500,
 /1000, /rate-limit, /blocked, /ip-block, /challenge and /country-challenge.
Keep the [required placeholders](https://developers.cloudflare.com/rules/custom-errors/reference/error-tokens/)
in these templates. Never configure the gallery as an error page.
