// Edit visitor copy here. The keys are the public paths on Pages.
const messages = {
  offline: {
    label: 'Offline', heading: "Crikey. We’re offline.",
    body: 'We’ve hit a patch of rough weather. Please try Seabreeze again in a few minutes.',
    note: 'Thanks for being part of Seabreeze since 1997.'
  },
  maintenance: {
    label: 'Maintenance', heading: 'Back on the water soon.',
    body: 'We’re doing some maintenance on Seabreeze. Please check back shortly.'
  },
  '500': {
    label: 'Server error', id: '500_errors', token: 'CLOUDFLARE_ERROR_500S_BOX'
  },
  '1000': {
    label: 'Connection error', id: '1000_errors', token: 'CLOUDFLARE_ERROR_1000S_BOX',
    heading: 'We couldn’t connect.', body: 'Please try again shortly. If the problem continues, include the error details below when contacting Seabreeze.'
  },
  'rate-limit': {
    label: 'Rate limit', id: 'ratelimit_block', heading: 'Give it a moment.',
    body: 'We’ve had a lot of requests from your connection. Wait a few minutes before trying again.'
  },
  blocked: {
    label: 'Security block', id: 'waf_block', heading: 'This request was blocked.',
    body: 'A security check stopped this request. If you think this was a mistake, please send the reference below to Seabreeze support.'
  },
  'ip-block': {
    label: 'Network block', id: 'ip_block', heading: 'Access unavailable.',
    body: 'Seabreeze isn’t available from this network or location. If this looks wrong, please share the reference below with Seabreeze support.'
  },
  challenge: {
    label: 'Managed challenge', id: 'managed_challenge', token: 'CAPTCHA_BOX',
    heading: 'One quick check.', body: 'Complete the security check below to continue to Seabreeze.'
  },
  'country-challenge': {
    label: 'Location challenge', id: 'country_challenge', token: 'CAPTCHA_BOX',
    heading: 'Let’s check your connection.', body: 'Please complete this security check before continuing to Seabreeze.'
  }
};
const routes = ['offline', 'maintenance', '500', '1000', 'rate-limit', 'blocked', 'ip-block', 'challenge', 'country-challenge'];
if (typeof module !== 'undefined') module.exports = { messages, routes };
