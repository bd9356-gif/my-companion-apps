// MyCompanionApps.com — home page: Chef Jen's Kitchen (December 2026 redesign; December 23: cleaner
// opening — logo above the navigation, three steps with a line each, a picture of the app; cream look).
// One featured product, Chef Jen's Kitchen. Chef Jen's Kitchen isn't launched yet, so the page
// says "Coming Soon" and links nowhere it can't keep its promise (no app, store or sign-up links).
// Recipes, cooking tips, Meet Chef Jen, sharing pages, admin and analytics are separate pages and
// are unchanged; this file is only the home page.

import type { Metadata } from 'next'

// The link preview (iMessage, Facebook, X, Slack…) uses the homepage's own Chef Jen's Kitchen image,
// not the site-wide MyCompanionApps default in layout.tsx. Recipe and tip pages keep their own previews.
const TITLE = 'Chef Jen’s Kitchen — Your AI Cooking Companion'
const DESCRIPTION = 'Where Great Cooking Begins with a Conversation. Built for Your Favorite Recipe App.'
const SHARE_IMAGE = {
  url: '/kitchen-home/kitchen-share.jpg',
  width: 1200,
  height: 630,
  alt: 'Chef Jen’s Kitchen — Your AI Cooking Companion. Where Great Cooking Begins with a Conversation.',
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Chef Jen’s Kitchen',
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
}

const CREAM = '#FBF8F3'          // soft ivory (toned down)
const INK = '#252A3A'            // deep navy text
const MUTED = '#5E6270'
const LINE = '#ECE5DA'
const GRAY = '#F4EFE7'           // Chef Jen's replies / soft panels
const PEACH = '#FBEEE2'          // the cook's messages
const PEACH_TEXT = '#A9511C'
const ORANGE = '#E07A2F'         // softer warm orange: icons, button
const ORANGE_TEXT = '#B85A1E'    // orange words on ivory (readable)
const ROUNDED = 'ui-rounded, "SF Pro Rounded", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
const SERIF = '"New York", "Iowan Old Style", Georgia, "Times New Roman", serif'

const NAV = [
  { label: 'The App', href: '#how-it-works' },
  { label: 'Recipes', href: '/recipes' },
  { label: 'Questions', href: '/tips' },
  { label: 'Meet Chef Jen', href: '/meet-chef-jen' },
]

function ChatIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H4a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 4 5.5Z" />
    </svg>
  )
}
function UtensilsIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 3v6a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3M7 11v10M17 3c-2 1.5-3 4-3 7h3v11" />
    </svg>
  )
}
function SendIcon({ color = ORANGE }: { color?: string }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </svg>
  )
}
// each step opens its part of How It Works (they look tappable, so they are)
const STEPS = [
  { icon: <ChatIcon />, text: 'Chat with Chef Jen', sub: 'Ask questions, swap ingredients and plan meals.', href: '#talk' },
  { icon: <UtensilsIcon />, text: 'Create & Tweak Recipes', sub: 'Adapt any dish to your tastes and your table.', href: '#create' },
  { icon: <SendIcon />, text: 'Send Recipes to Your App', sub: 'Send the finished recipe to the app you already use.', href: '#send' },
]

/** A picture of the app: a phone showing a short conversation and the recipe card it made. */
function PhonePreview() {
  return (
    <div className="mx-auto w-[280px] sm:w-[300px] rounded-[42px] p-2.5 shadow-xl" style={{ backgroundColor: INK }} aria-label="Chef Jen’s Kitchen on iPhone: a short conversation and the recipe card it made" role="img">
      <div className="rounded-[34px] bg-white overflow-hidden">
        <div className="flex justify-center pt-2.5 pb-1"><div className="h-5 w-24 rounded-full" style={{ backgroundColor: INK }} /></div>
        <p className="text-center text-[13px] font-bold pb-2 border-b" style={{ borderColor: LINE }}>Create a recipe</p>
        <div className="p-3 space-y-2.5 text-[13px] leading-snug text-left">
          <p className="ml-10 rounded-2xl px-3 py-2 font-medium" style={{ backgroundColor: PEACH, color: PEACH_TEXT }}>
            Something cozy with chicken and white wine for four?
          </p>
          <p className="mr-10 rounded-2xl px-3 py-2" style={{ backgroundColor: GRAY }}>
            Let&rsquo;s make chicken in a white wine, shallot and garlic sauce. Here&rsquo;s your card.
          </p>
          <div className="rounded-2xl border p-3" style={{ borderColor: LINE }}>
            <p className="text-[10px] font-bold tracking-wider" style={{ color: ORANGE_TEXT }}>RECIPE CARD</p>
            <p className="mt-0.5 text-[15px] font-bold leading-snug" style={{ fontFamily: SERIF }}>White Wine Chicken with Shallots</p>
            <p className="mt-0.5 text-[11px]" style={{ color: MUTED }}>Serves 4 · Prep 10 min · Cook 20 min</p>
            <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold text-white" style={{ backgroundColor: ORANGE }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" /></svg>
              Send to Recipe App
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: CREAM, color: INK, fontFamily: ROUNDED }}>

      {/* ── Logo, then navigation (sticky) ───────────────────── */}
      <div className="pt-4 pb-3 px-5" style={{ backgroundColor: CREAM }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/kitchen-home/chef-jens-kitchen-banner.png" alt="Chef Jen's Kitchen — Your AI Cooking Companion"
          width={1400} height={366} className="block mx-auto w-[78%] max-w-[300px] md:max-w-[360px] h-auto" />
      </div>
      <header className="sticky top-0 z-20 border-y bg-[#FBF8F3]/95 backdrop-blur" style={{ borderColor: LINE }}>
        <nav className="max-w-5xl mx-auto px-1 h-12 sm:h-14 flex flex-wrap items-center justify-center gap-x-4 min-[375px]:gap-x-6 gap-y-0 sm:gap-x-10 whitespace-nowrap text-[14px] min-[375px]:text-[15px] sm:text-[15px] md:text-base font-semibold" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="py-2 hover:underline underline-offset-4" style={{ color: INK }}>{n.label}</a>
          ))}
        </nav>
      </header>

      {/* ── Opening ──────────────────────────────────────────── */}
      <section style={{ background: `linear-gradient(180deg, ${CREAM} 0%, #F5EEE4 100%)` }}>
        <div className="max-w-5xl mx-auto px-5 pt-8 md:pt-14 pb-12 md:pb-16 md:grid md:grid-cols-2 md:gap-12 md:items-center">
          <div className="text-center md:text-left">
            <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-bold" style={{ fontFamily: SERIF }}>
              Where Great Cooking Begins with a Conversation.
            </h1>
            <p className="mt-5 text-[21px] md:text-[24px] font-bold italic" style={{ color: ORANGE_TEXT }}>
              Built for Your Favorite Recipe App.
            </p>
            <p className="mt-2 text-[17px] md:text-[19px] leading-snug" style={{ color: MUTED }}>
              No need to replace the recipe app<br className="sm:hidden" /> you already love.
            </p>

            <ul className="mt-7 mx-auto md:mx-0 max-w-md space-y-5 text-left">
              {STEPS.map((s) => (
                <li key={s.text}>
                  <a href={s.href} className="group flex items-start gap-4" style={{ color: INK }}>
                    <span className="mt-0.5 shrink-0">{s.icon}</span>
                    <span className="flex-1">
                      <span className="block text-[18px] font-bold group-hover:underline underline-offset-4">{s.text}</span>
                      <span className="block mt-0.5 text-[15px] leading-snug" style={{ color: MUTED }}>{s.sub}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-[15px] font-semibold" style={{ color: MUTED }}>Coming soon to iPhone &amp; the web</p>
            <a href="#how-it-works" className="mt-3 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[17px] font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: ORANGE }}>
              See How It Works
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
            </a>
          </div>

          <div className="mt-12 md:mt-0">
            <PhonePreview />
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section id="how-it-works" className="scroll-mt-16 bg-white">
        <div className="max-w-5xl mx-auto px-5 py-12 md:py-16">
          <h2 className="text-center text-[28px] md:text-[34px] font-bold">How Chef Jen&rsquo;s Kitchen Works</h2>
          <p className="text-center mt-2 text-[17px]" style={{ color: MUTED }}>Talk. Create. Send.</p>

          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {/* 1 — Talk */}
            <li id="talk" className="scroll-mt-20 rounded-3xl border p-5" style={{ borderColor: LINE, backgroundColor: CREAM }}>
              <Step n={1} title="Talk" text="Ask Chef Jen anything about cooking, or tell her what you'd like to make." />
              <div className="mt-4 space-y-2 text-[15px]">
                <p className="ml-8 rounded-2xl px-3.5 py-2.5 font-medium" style={{ backgroundColor: PEACH, color: PEACH_TEXT }}>
                  Can you make a recipe with white wine and chicken?
                </p>
                <p className="mr-8 rounded-2xl px-3.5 py-2.5" style={{ backgroundColor: GRAY }}>
                  Let&rsquo;s make chicken in a white wine, shallot and garlic sauce.
                </p>
              </div>
            </li>

            {/* 2 — Create */}
            <li id="create" className="scroll-mt-20 rounded-3xl border p-5" style={{ borderColor: LINE, backgroundColor: CREAM }}>
              <Step n={2} title="Create" text="Chef Jen writes the recipe. Change anything — servings, ingredients, how you like it." />
              <div className="mt-4 rounded-2xl border bg-white p-4" style={{ borderColor: LINE }}>
                <p className="text-[11px] font-bold tracking-wider" style={{ color: ORANGE_TEXT }}>RECIPE</p>
                <p className="mt-1 text-[17px] font-bold leading-snug" style={{ fontFamily: SERIF }}>White Wine Chicken with Shallots</p>
                <p className="mt-1 text-[13px]" style={{ color: MUTED }}>Serves 4 · Prep 10 min · Cook 20 min</p>
                <p className="mt-3 inline-block rounded-2xl px-3 py-1.5 text-[14px] font-medium" style={{ backgroundColor: PEACH, color: PEACH_TEXT }}>
                  Make it for six.
                </p>
              </div>
            </li>

            {/* 3 — Send */}
            <li id="send" className="scroll-mt-20 rounded-3xl border p-5" style={{ borderColor: LINE, backgroundColor: CREAM }}>
              <Step n={3} title="Send" text="Send the finished recipe to the recipe app you already use. It keeps your collection." />
              <div className="mt-4 rounded-2xl border bg-white p-4 flex flex-col items-center gap-3" style={{ borderColor: LINE }}>
                <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-bold text-white" style={{ backgroundColor: ORANGE }}>
                  <SendIcon color="#FFFFFF" /> Send to Recipe App
                </span>
                <p className="text-[14px] text-center" style={{ color: MUTED }}>Your recipe, saved where you keep the rest.</p>
              </div>
            </li>
          </ol>

          <p className="mt-10 text-center text-[17px]">
            Chef Jen&rsquo;s Kitchen is <strong>coming soon</strong> to iPhone and the web.
          </p>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t px-4 py-6" style={{ backgroundColor: GRAY, borderColor: LINE }}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm" style={{ color: MUTED }}>© 2026 MyCompanionApps</p>
          <div className="flex gap-5">
            <a href="/privacy" className="text-sm hover:underline" style={{ color: MUTED }}>Privacy</a>
            <a href="/terms" className="text-sm hover:underline" style={{ color: MUTED }}>Terms</a>
            <a href="/support" className="text-sm hover:underline" style={{ color: MUTED }}>Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Step({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: ORANGE }}>{n}</span>
        <h3 className="text-[22px] font-bold">{title}</h3>
      </div>
      <p className="mt-2 text-[16px] leading-snug">{text}</p>
    </div>
  )
}
