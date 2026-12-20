// MyCompanionApps.com — home page: Chef Jen's Kitchen (December 2026 redesign).
// One featured product, Chef Jen's Kitchen. Chef Jen's Kitchen isn't launched yet, so the page
// says "Coming Soon" and links nowhere it can't keep its promise (no app, store or sign-up links).
// Recipes, cooking tips, Meet Chef Jen, sharing pages, admin and analytics are separate pages and
// are unchanged; this file is only the home page.

import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Chef Jen's Kitchen — Where Great Cooking Begins with a Conversation",
  description:
    "Chef Jen is your AI cooking companion. Talk through any dish, create and tweak the recipe, and send it to the recipe app you already love.",
}

const CREAM = '#FFF8EF'
const CHOCOLATE = '#3B1A0E'
const ORANGE = '#E8590C'
const ROUNDED = 'ui-rounded, "SF Pro Rounded", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
const SERIF = '"New York", "Iowan Old Style", Georgia, "Times New Roman", serif'

const NAV = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Recipes', href: '/recipes' },
  { label: 'Cooking Tips', href: '/cooking-tips' },
  { label: 'Meet Chef Jen', href: '/meet-chef-jen' },
]

function ChatIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H4a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 4 5.5Z" />
    </svg>
  )
}
function UtensilsIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 3v6a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3M7 11v10M17 3c-2 1.5-3 4-3 7h3v11" />
    </svg>
  )
}
function SendIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </svg>
  )
}
function Sparkle() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#1E3A8A" aria-hidden="true">
      <path d="M12 2l1.8 5.6L19.5 9l-5.7 1.5L12 16l-1.8-5.5L4.5 9l5.7-1.4L12 2Zm7 12 .9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14Z" />
    </svg>
  )
}

const BENEFITS = [
  { icon: <ChatIcon />, text: 'Chat with Chef Jen' },
  { icon: <UtensilsIcon />, text: 'Create & Tweak Recipes' },
  { icon: <SendIcon />, text: 'Send Recipes to Your App' },
]

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: CREAM, color: CHOCOLATE, fontFamily: ROUNDED }}>

      {/* ── Header ───────────────────────────────────────────── */}
      <header className="sticky top-0 z-20 border-b" style={{ backgroundColor: '#FFFFFF', borderColor: '#EFE4D6' }}>
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Chef Jen's Kitchen home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/kitchen-home/chef-jen-badge-small.png" alt="" width={40} height={38} className="w-10 h-auto" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/kitchen-home/chef-jens-kitchen-title.png" alt="Chef Jen's Kitchen" width={1000} height={189} className="w-36 sm:w-44 h-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-6 ml-auto text-[15px] font-semibold" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="hover:underline underline-offset-4" style={{ color: CHOCOLATE }}>{n.label}</a>
            ))}
          </nav>

          <span className="ml-auto md:ml-4 shrink-0 rounded-full px-3 py-1.5 text-sm font-bold text-white" style={{ backgroundColor: ORANGE }}>
            Coming Soon
          </span>

          {/* phones: a simple menu with the same four links (no script needed) */}
          <details className="md:hidden relative">
            <summary className="list-none cursor-pointer p-2 -mr-2" aria-label="Menu">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={CHOCOLATE} strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </summary>
            <div className="absolute right-0 mt-2 w-52 rounded-2xl border bg-white shadow-lg py-2" style={{ borderColor: '#EFE4D6' }}>
              {NAV.map((n) => (
                <a key={n.href} href={n.href} className="block px-4 py-2.5 text-base font-semibold" style={{ color: CHOCOLATE }}>{n.label}</a>
              ))}
            </div>
          </details>
        </div>
      </header>

      {/* ── Opening ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: `linear-gradient(180deg, ${CREAM} 0%, #FBEBDA 100%)` }}>
        <div className="max-w-2xl mx-auto px-5 pt-8 md:pt-14 text-center">
          <p className="inline-flex items-center gap-1.5 rounded-full border bg-white/80 px-4 py-1.5 text-[15px] font-semibold" style={{ borderColor: '#D9DDE8', color: '#1E3A8A' }}>
            <Sparkle /> Your AI Cooking Companion
          </p>

          <h1 className="mt-5 text-[34px] leading-[1.12] md:text-[52px] font-bold italic" style={{ fontFamily: SERIF }}>
            Where Great Cooking Begins with a{' '}
            <span className="relative inline-block">
              Conversation.
              <svg className="absolute left-0 -bottom-2 w-full" height="10" viewBox="0 0 300 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 7 C 80 1, 220 1, 296 7" stroke={ORANGE} strokeWidth="3.5" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-6 text-[21px] md:text-[26px] font-bold italic" style={{ color: '#C2410C' }}>
            Built for Your Favorite Recipe App.
          </p>
          <p className="mt-2 text-[17px] md:text-[19px] font-medium leading-snug">
            No need to replace the recipe app<br className="sm:hidden" /> you already love.
          </p>

          <ul className="mt-6 mx-auto max-w-sm rounded-2xl border bg-white/90 text-left shadow-sm divide-y" style={{ borderColor: '#EFE4D6' }}>
            {BENEFITS.map((b) => (
              <li key={b.text} className="flex items-center gap-4 px-5 py-3.5 text-[17px] font-semibold" style={{ borderColor: '#EFE4D6' }}>
                {b.icon}<span>{b.text}</span>
              </li>
            ))}
          </ul>

          <p className="mt-7 inline-block whitespace-nowrap rounded-full border-2 px-6 py-3 text-[17px] md:text-[19px] font-bold" style={{ borderColor: ORANGE, color: '#C2410C', backgroundColor: '#FFFFFF' }}>
            Coming Soon to iPhone &amp; the Web
          </p>
        </div>

        {/* the warm kitchen counter */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/kitchen-home/kitchen-counter.jpg" alt="" width={598} height={194} className="block w-full max-w-2xl mx-auto h-auto mt-6"
          style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)', maskImage: 'linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)' }} />
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section id="how-it-works" className="scroll-mt-20 bg-white">
        <div className="max-w-5xl mx-auto px-5 py-12 md:py-16">
          <h2 className="text-center text-[28px] md:text-[34px] font-bold">How Chef Jen&rsquo;s Kitchen Works</h2>
          <p className="text-center mt-2 text-[17px]" style={{ color: '#6B5A50' }}>Talk. Create. Send.</p>

          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {/* 1 — Talk */}
            <li className="rounded-3xl border p-5" style={{ borderColor: '#EFE4D6', backgroundColor: CREAM }}>
              <Step n={1} title="Talk" text="Ask Chef Jen anything about cooking, or tell her what you'd like to make." />
              <div className="mt-4 space-y-2 text-[15px]">
                <p className="ml-8 rounded-2xl px-3.5 py-2.5 font-medium" style={{ backgroundColor: '#FDF0E6', color: '#B5401A' }}>
                  Can you make a recipe with white wine and chicken?
                </p>
                <p className="mr-8 rounded-2xl px-3.5 py-2.5" style={{ backgroundColor: '#F2F2F7' }}>
                  Let&rsquo;s make chicken in a white wine, shallot and garlic sauce.
                </p>
              </div>
            </li>

            {/* 2 — Create */}
            <li className="rounded-3xl border p-5" style={{ borderColor: '#EFE4D6', backgroundColor: CREAM }}>
              <Step n={2} title="Create" text="Chef Jen writes the recipe. Change anything — servings, ingredients, how you like it." />
              <div className="mt-4 rounded-2xl border bg-white p-4" style={{ borderColor: '#EFE4D6' }}>
                <p className="text-[11px] font-bold tracking-wider" style={{ color: '#C2410C' }}>RECIPE</p>
                <p className="mt-1 text-[17px] font-bold leading-snug" style={{ fontFamily: SERIF }}>White Wine Chicken with Shallots</p>
                <p className="mt-1 text-[13px]" style={{ color: '#6B5A50' }}>Serves 4 · Prep 10 min · Cook 20 min</p>
                <p className="mt-3 inline-block rounded-2xl px-3 py-1.5 text-[14px] font-medium" style={{ backgroundColor: '#FDF0E6', color: '#B5401A' }}>
                  Make it for six.
                </p>
              </div>
            </li>

            {/* 3 — Send */}
            <li className="rounded-3xl border p-5" style={{ borderColor: '#EFE4D6', backgroundColor: CREAM }}>
              <Step n={3} title="Send" text="Send the finished recipe to the recipe app you already use. It keeps your collection." />
              <div className="mt-4 rounded-2xl border bg-white p-4 flex flex-col items-center gap-3" style={{ borderColor: '#EFE4D6' }}>
                <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-bold" style={{ backgroundColor: '#FDEBDD', color: '#C2410C' }}>
                  <SendIcon /> Send to Recipe App
                </span>
                <p className="text-[14px] text-center" style={{ color: '#6B5A50' }}>Your recipe, saved where you keep the rest.</p>
              </div>
            </li>
          </ol>

          <p className="mt-10 text-center text-[17px]">
            Chef Jen&rsquo;s Kitchen is <strong>coming soon</strong> to iPhone and the web.
          </p>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t px-4 py-6" style={{ backgroundColor: '#F6EEE3', borderColor: '#EFE4D6' }}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm" style={{ color: '#7A6A60' }}>© 2026 MyCompanionApps</p>
          <div className="flex gap-5">
            <a href="/privacy" className="text-sm hover:underline" style={{ color: '#7A6A60' }}>Privacy</a>
            <a href="/terms" className="text-sm hover:underline" style={{ color: '#7A6A60' }}>Terms</a>
            <a href="/support" className="text-sm hover:underline" style={{ color: '#7A6A60' }}>Support</a>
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
