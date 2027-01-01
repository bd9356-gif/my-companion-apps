// GET /api/internal?set=on | off — "this is me" switch for Google Analytics (December 29, 2026).
//
// Open mycompanionapps.com/api/internal?set=on once in each browser you use (Mac Safari, iPhone
// Safari, Chrome…). It saves a cookie (mca_internal=1) for mycompanionapps.com and its
// subdomains (recipe.mycompanionapps.com), set by the server so Safari keeps it (about 13
// months). Pages then send traffic_type=internal with every Google Analytics hit, and the GA4
// "Internal traffic" data filter keeps those visits out of the reports. ?set=off removes it.
// Opening it with no ?set just shows whether this browser is marked. This page itself is never
// counted (it has no analytics).

import { isHomeIp, visitorIp } from '@/lib/homeIp'

export const dynamic = 'force-dynamic'

const COOKIE = 'mca_internal'

function page(title: string, body: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head>
<body style="font-family:system-ui,-apple-system,sans-serif;max-width:520px;margin:15vh auto;padding:0 24px;text-align:center;color:#2C1810">
<h1 style="font-size:24px">${title}</h1><p style="color:#78716C;line-height:1.5">${body}</p>
<p><a href="/api/internal?set=on" style="color:#C8401A">Mark this browser</a> &nbsp;·&nbsp; <a href="/api/internal?set=off" style="color:#C8401A">Unmark</a> &nbsp;·&nbsp; <a href="/" style="color:#C8401A">Home</a></p></body></html>`
}

export async function GET(req: Request) {
  const url = new URL(req.url)
  const set = url.searchParams.get('set')
  const host = (req.headers.get('x-forwarded-host') || req.headers.get('host') || url.hostname).split(':')[0]
  const real = /(^|\.)mycompanionapps\.com$/.test(host)
  const domain = real ? '; Domain=.mycompanionapps.com' : ''
  const headers = new Headers({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' })

  if (set === 'on') {
    headers.append('set-cookie', `${COOKIE}=1; Path=/${domain}; Max-Age=34560000; Secure; SameSite=Lax`)
    return new Response(page('This browser is marked as you', 'Your visits from this browser on mycompanionapps.com and the public recipe pages are marked as internal and kept out of Google Analytics reports. Do this once in each browser and device you use.'), { headers })
  }
  if (set === 'off') {
    headers.append('set-cookie', `${COOKIE}=; Path=/${domain}; Max-Age=0; Secure; SameSite=Lax`)
    return new Response(page('This browser is no longer marked', 'Visits from this browser count as a normal visitor again.'), { headers })
  }
  // Home check (Jan 2027): the IP this website sees, and whether it's one of the home addresses in
  // the Vercel setting OWNER_HOME_IPS. From home, Google Analytics isn't loaded at all (proxy.ts).
  const ip = visitorIp(req.headers)
  const home = isHomeIp(ip)
  if (home === true) {
    return new Response(page('This is you — not counted', `Your IP as this website sees it: ${ip}. It matches your home address, so Google Analytics doesn’t load for your visits from here, on any device or browser.`), { headers })
  }
  const marked = (req.headers.get('cookie') || '').split(/;\s*/).includes(`${COOKIE}=1`)
  const ipLine = ` Your IP as this website sees it: ${ip || 'unknown'}${home === false ? ' (not one of your home addresses).' : '.'}`
  return new Response(page(marked ? 'This browser is marked as you' : 'This browser is not marked',
    (marked ? 'Your visits from this browser are kept out of Google Analytics reports.' : 'Visits from this browser count as a normal visitor.') + ipLine), { headers })
}
