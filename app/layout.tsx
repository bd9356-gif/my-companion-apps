import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mycompanionapps.com"),
  title: "MyCompanionApps",
  description:
    "Where your real life and your AI companion meet.",
  applicationName: "MyCompanionApps",
  // Open Graph + Twitter Card metadata: the default link preview (iMessage, WhatsApp, X, LinkedIn,
  // Slack, Facebook…) for any page that doesn't set its own. Chef Jen's Kitchen branding
  // (December 2026), the same image as the homepage. 1200×630, the recommended preview size.
  // Recipe, cooking-tip and other pages with their own previews keep them.
  openGraph: {
    type: "website",
    siteName: "Chef Jen’s Kitchen",
    title: "Chef Jen’s Kitchen — Your AI Cooking Companion",
    description: "Where Great Cooking Begins with a Conversation. Built for Your Favorite Recipe App.",
    images: [
      {
        url: "/kitchen-home/kitchen-share.jpg",
        width: 1200,
        height: 630,
        alt: "Chef Jen’s Kitchen — Your AI Cooking Companion. Where Great Cooking Begins with a Conversation.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chef Jen’s Kitchen — Your AI Cooking Companion",
    description: "Where Great Cooking Begins with a Conversation. Built for Your Favorite Recipe App.",
    images: ["/kitchen-home/kitchen-share.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head><meta name="p:domain_verify" content="1849040e58f1fd56cee76fc2e7b37f08" /></head>
      <body className="min-h-full flex flex-col">
        <Script id="google-analytics" strategy="afterInteractive">{`
          // Google Analytics (GA4 G-YWGNHS7MP7). Analytics cleanup, December 29, 2026:
          //  • counts only the real website (mycompanionapps.com / www) — never Vercel preview or
          //    development addresses — and never /admin (Website Publishing);
          //  • a browser marked "this is me" (mycompanionapps.com/api/internal?set=on, cookie
          //    mca_internal) sends traffic_type=internal, which the GA4 Internal traffic data filter
          //    removes from reports.
          // window['ga-disable-…'] is Google's own switch; it's set before every page change so a
          // page that isn't counted is never sent, even when reached without reloading.
          (function () {
            var ID = 'G-YWGNHS7MP7';
            var REAL = /^(www\\.)?mycompanionapps\\.com$/.test(location.hostname);
            var internal = /(?:^|;\\s*)mca_internal=1(?:;|$)/.test(document.cookie);
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            // From home (mca_home cookie, set by proxy.ts from the home IP): not loaded or sent at all (Jan 2027).
            function home() { return /(?:^|;\\s*)mca_home=1(?:;|$)/.test(document.cookie); }
            function counted(path) { return REAL && !/^\\/admin(\\/|$)/.test(path) && !home(); }
            function pathOf(url) { try { return new URL(String(url), location.href).pathname; } catch (e) { return location.pathname; } }
            var loaded = false;
            function update() {
              var ok = counted(location.pathname);
              window['ga-disable-' + ID] = !ok;
              if (ok && !loaded) {
                loaded = true;
                var s = document.createElement('script');
                s.async = true;
                s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
                document.head.appendChild(s);
                // marked browsers: traffic_type on every event, as Google documents (Dec 30, 2026)
                if (internal) gtag('set', { traffic_type: 'internal' });
                gtag('js', new Date());
                gtag('config', ID, internal ? { traffic_type: 'internal' } : {});
              }
            }

            // Engagement time goes to the right page (Nov 2026 fix). Next.js changes pages without
            // reloading, and GA4 attaches the time spent on a page to the NEXT event it sends — on a
            // plain link that was the next page's page_view, so a tip's time was credited to the tips
            // list. Just before each page change, send a small page_leave event that still carries the
            // page being left; the time lands there and the next page starts from zero.
            var lastHref = location.href, lastTitle = document.title;
            function leave() {
              gtag('event', 'page_leave', { page_location: lastHref, page_title: lastTitle });
            }
            var push = history.pushState;
            history.pushState = function (state, unused, url) {
              var next = url == null ? location.href : new URL(String(url), location.href).href;
              if (next.split('#')[0] !== location.href.split('#')[0]) { lastHref = location.href; lastTitle = document.title; leave(); }
              window['ga-disable-' + ID] = !counted(pathOf(next));
              var result = push.apply(this, arguments);
              lastHref = location.href;
              update();
              return result;
            };
            var replace = history.replaceState;
            history.replaceState = function (state, unused, url) {
              if (url != null) window['ga-disable-' + ID] = !counted(pathOf(url));
              var result = replace.apply(this, arguments);
              lastHref = location.href;
              update();
              return result;
            };
            // Back / forward: the address has already changed, so use the page we were on.
            window.addEventListener('popstate', function () {
              if (location.href.split('#')[0] !== lastHref.split('#')[0]) leave();
              window['ga-disable-' + ID] = !counted(location.pathname);
              lastHref = location.href;
              update();
            }, true);
            // Keep the title current once the new page has set it.
            new MutationObserver(function () { if (location.href === lastHref) lastTitle = document.title; })
              .observe(document.querySelector('head') || document.documentElement, { subtree: true, childList: true, characterData: true });

            update();
          })();
        `}</Script>
        {children}
      </body>
    </html>
  );
}
