function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

// The file:// gallery and the publisher use exactly the same renderer.
function renderPage(route, { messages, coast, logo, styles, maintenance, preview = false }) {
  const page = messages[route];
  const outage = route === 'offline' || route === '500';
  const scheduled = maintenance && (outage || route === 'maintenance');
  const copy = scheduled ? messages.maintenance : outage ? messages.offline : page;
  const verification = page.token === 'CAPTCHA_BOX';
  const ray = preview ? 'EXAMPLE1234' : '::RAY_ID::';
  let extra = '';
  if (verification) {
    extra = preview ? '<div class="sample">Cloudflare verification appears here</div>' : '::CAPTCHA_BOX::';
  } else if (page.token) {
    const diagnostic = preview ? 'Example error · Reference ' + ray : '::' + page.token + '::';
    extra = '<details><summary>Technical details</summary>' + diagnostic + '</details>';
  } else if (page.id) {
    extra = '<small>Reference: ' + ray + '</small>';
  }
  const title = escapeHtml(copy.heading);
  const retry = outage || route === 'maintenance' || route === '1000';
  const destination = route === '500' || route === '1000' ? '' : 'https://www.seabreeze.com.au/';
  const estimate = scheduled ? new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Perth', weekday: 'short', day: 'numeric', month: 'short',
    hour: 'numeric', minute: '2-digit'
  }).format(maintenance.until) : '';
  return `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${title} | Seabreeze</title>
${styles}
</head>
<body>
<main>
  <header><img src="${logo}" width="124" height="62" alt="Seabreeze"></header>
  <section>
    <h1>${title}</h1>
    <p id="message">${escapeHtml(scheduled ? maintenance.reason : copy.body)}</p>
    ${scheduled ? `<p id="estimate">Estimated return<br><strong>${estimate} AWST</strong></p>` : ''}
    ${retry ? `<a class="retry" ${preview ? 'aria-disabled="true"' : `href="${destination}"`}>${destination ? 'Visit Seabreeze' : 'Try again'}</a>` : ''}
    ${copy.note ? '<small>' + escapeHtml(copy.note) + '</small>' : ''}
    ${extra}
  </section>
  ${verification ? '' : `<div class="premium-coast">
    ${coast}
    <label><input type="checkbox" aria-label="Pause animation"><span aria-hidden="true"></span></label>
  </div>`}
</main>
${scheduled ? `<script>
function updateNotice() {
  const remaining = ${maintenance.until} - Date.now();
  if (remaining > 0) return setTimeout(updateNotice, Math.min(remaining, 60000));
  document.querySelector('h1').textContent = document.title = 'Seabreeze is temporarily unavailable';
  document.getElementById('message').textContent = 'Please try again shortly.';
  document.getElementById('estimate').remove();
}
updateNotice();
</script>` : ''}
</body>
</html>`;
}
if (typeof module !== 'undefined') module.exports = renderPage;
