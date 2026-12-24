// MyCompanionApps.com — home page: Chef Jen's Kitchen (December 2026 redesign; December 24: two
// experiences — Chat with Chef Jen and Create a Recipe — a stand-alone cooking companion that also
// works alongside the cook's recipe app). Logo, menu, colors and footer: components/KitchenChrome.
// Chef Jen's Kitchen isn't launched yet, so the page says "Coming Soon" and links nowhere it can't
// keep its promise (no app, store or sign-up links).
// GA4: nav_click (menu), home_cta_click (the two experiences and See How It Works).

import type { Metadata } from 'next'

// The link preview (iMessage, Facebook, X, Slack…) uses the homepage's own Chef Jen's Kitchen image,
// not the site-wide MyCompanionApps default in layout.tsx. Recipe and tip pages keep their own previews.
const TITLE = 'Chef Jen’s Kitchen — Your AI Cooking Companion'
const DESCRIPTION = 'Where Great Cooking Begins with a Conversation. Don’t just ask a question. Have a conversation.'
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

import TrackedLink from './recipes/TrackedLink'
import { K, KitchenHeader, KitchenFooter, ChatIcon, UtensilsIcon, SendIcon, EXPERIENCES } from './components/KitchenChrome'

const ICONS: Record<string, React.ReactNode> = { chat: <ChatIcon />, create: <UtensilsIcon /> }

function PhonePreview() {
  return (
    <div className="mx-auto w-[280px] sm:w-[300px] rounded-[42px] p-2.5 shadow-xl" style={{ backgroundColor: K.INK }} aria-label="Chef Jen’s Kitchen on iPhone: a short conversation and the recipe card it made" role="img">
      <div className="rounded-[34px] bg-white overflow-hidden">
        <div className="flex justify-center pt-2.5 pb-1"><div className="h-5 w-24 rounded-full" style={{ backgroundColor: K.INK }} /></div>
        <p className="text-center text-[13px] font-bold pb-2 border-b" style={{ borderColor: K.LINE }}>Create a recipe</p>
        <div className="p-3 space-y-2.5 text-[13px] leading-snug text-left">
          <p className="ml-10 rounded-2xl px-3 py-2 font-medium" style={{ backgroundColor: K.PEACH, color: K.PEACH_TEXT }}>
            Something cozy with chicken and white wine for four?
          </p>
          <p className="mr-10 rounded-2xl px-3 py-2" style={{ backgroundColor: K.GRAY }}>
            Let&rsquo;s make chicken in a white wine, shallot and garlic sauce. Here&rsquo;s your card.
          </p>
          <div className="rounded-2xl border p-3" style={{ borderColor: K.LINE }}>
            <p className="text-[10px] font-bold tracking-wider" style={{ color: K.ORANGE_TEXT }}>RECIPE CARD</p>
            <p className="mt-0.5 text-[15px] font-bold leading-snug" style={{ fontFamily: K.SERIF }}>White Wine Chicken with Shallots</p>
            <p className="mt-0.5 text-[11px]" style={{ color: K.MUTED }}>Serves 4 · Prep 10 min · Cook 20 min</p>
            <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold text-white" style={{ backgroundColor: K.ORANGE }}>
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
    <div className="min-h-screen" style={{ backgroundColor: K.CREAM, color: K.INK, fontFamily: K.ROUNDED }}>
      <KitchenHeader page="home" />

      {/* ── Opening ──────────────────────────────────────────── */}
      <section style={{ background: `linear-gradient(180deg, ${K.CREAM} 0%, #F5EEE4 100%)` }}>
        <div className="max-w-5xl mx-auto px-5 pt-8 md:pt-14 pb-12 md:pb-16 md:grid md:grid-cols-2 md:gap-12 md:items-center">
          <div className="text-center md:text-left">
            <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-bold" style={{ fontFamily: K.SERIF }}>
              Where Great Cooking Begins with a Conversation.
            </h1>
            <p className="mt-5 text-[21px] md:text-[24px] font-bold italic leading-snug" style={{ color: K.ORANGE_TEXT }}>
              Don&rsquo;t just ask a question. Have a&nbsp;conversation.
            </p>
            <p className="mt-2 text-[17px] md:text-[19px] leading-snug" style={{ color: K.MUTED }}>
              A cooking companion that works on its own, or alongside the recipe app you already&nbsp;love.
            </p>

            <ul className="mt-7 mx-auto md:mx-0 max-w-md space-y-5 text-left">
              {EXPERIENCES.map((x) => (
                <li key={x.key}>
                  <TrackedLink href={`#${x.key === 'chat' ? 'talk' : 'create'}`} event="home_cta_click" params={{ cta: x.key, cta_location: 'opening' }}
                    className="group flex items-start gap-4" style={{ color: K.INK }}>
                    <span className="mt-0.5 shrink-0">{ICONS[x.key]}</span>
                    <span className="flex-1">
                      <span className="block text-[18px] font-bold group-hover:underline underline-offset-4">{x.title}</span>
                      <span className="block mt-0.5 text-[15px] leading-snug" style={{ color: K.MUTED }}>{x.line}</span>
                    </span>
                  </TrackedLink>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-[15px] font-semibold" style={{ color: K.MUTED }}>Coming soon to iPhone &amp; the web</p>
            <TrackedLink href="#how-it-works" event="home_cta_click" params={{ cta: 'see_how_it_works', cta_location: 'opening' }}
              className="mt-3 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[17px] font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: K.ORANGE }}>
              See How It Works
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
            </TrackedLink>
          </div>

          <div className="mt-12 md:mt-0">
            <PhonePreview />
          </div>
        </div>
      </section>

      {/* ── How it works: two experiences, how they connect, works on its own ─── */}
      <section id="how-it-works" className="scroll-mt-16 bg-white">
        <div className="max-w-5xl mx-auto px-5 py-12 md:py-16">
          <h2 className="text-center text-[28px] md:text-[34px] font-bold">How Chef Jen&rsquo;s Kitchen Works</h2>
          <p className="text-center mt-2 text-[17px]" style={{ color: K.MUTED }}>Two ways to cook with Chef Jen.</p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {/* Chat with Chef Jen */}
            <div id="talk" className="scroll-mt-20 rounded-3xl border p-5" style={{ borderColor: K.LINE, backgroundColor: K.CREAM }}>
              <Experience icon={<ChatIcon />} title="Chat with Chef Jen" line="Let’s talk about what’s cooking!"
                text="Ask about techniques, ingredients, substitutions, meal ideas, or what went wrong last time. No recipe needed. The conversation itself is the point." />
              <div className="mt-4 space-y-2 text-[15px]">
                <p className="ml-8 rounded-2xl px-3.5 py-2.5 font-medium" style={{ backgroundColor: K.PEACH, color: K.PEACH_TEXT }}>
                  My butter sauce keeps breaking. What am I doing wrong?
                </p>
                <p className="mr-8 rounded-2xl px-3.5 py-2.5" style={{ backgroundColor: K.GRAY }}>
                  Usually the pan&rsquo;s too hot. Take it off the heat and add the butter a little at a time.
                </p>
              </div>
            </div>

            {/* Create a Recipe */}
            <div id="create" className="scroll-mt-20 rounded-3xl border p-5" style={{ borderColor: K.LINE, backgroundColor: K.CREAM }}>
              <Experience icon={<UtensilsIcon />} title="Create a Recipe" line="From your imagination to a recipe."
                text="Describe what you’d like to cook. Chef Jen writes a working recipe you can adjust, resize, add a picture to, print, or send to a compatible recipe app." />
              <div className="mt-4 rounded-2xl border bg-white p-4" style={{ borderColor: K.LINE }}>
                <p className="text-[11px] font-bold tracking-wider" style={{ color: K.ORANGE_TEXT }}>RECIPE</p>
                <p className="mt-1 text-[17px] font-bold leading-snug" style={{ fontFamily: K.SERIF }}>White Wine Chicken with Shallots</p>
                <p className="mt-1 text-[13px]" style={{ color: K.MUTED }}>Serves 4 · Prep 10 min · Cook 20 min</p>
                <p className="mt-3 inline-block rounded-2xl px-3 py-1.5 text-[14px] font-medium" style={{ backgroundColor: K.PEACH, color: K.PEACH_TEXT }}>
                  Make it for six.
                </p>
              </div>
            </div>
          </div>

          {/* How they connect; works on its own */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border p-5" style={{ borderColor: K.LINE }}>
              <div className="flex items-center gap-3">
                <ChatIcon size={22} /><span aria-hidden="true" style={{ color: K.MUTED }}>→</span><UtensilsIcon size={22} />
                <h3 className="text-[19px] font-bold">From Conversation to Recipe</h3>
              </div>
              <p className="mt-2 text-[16px] leading-snug">
                Sometimes a conversation leads to a recipe. When it does, Chef Jen can help you create it.
                Your conversations stay saved, even after a working recipe card is done.
              </p>
            </div>
            <div className="rounded-3xl border p-5" style={{ borderColor: K.LINE }}>
              <div className="flex items-center gap-3">
                <SendIcon size={22} />
                <h3 className="text-[19px] font-bold">Works on Its Own</h3>
              </div>
              <p className="mt-2 text-[16px] leading-snug">
                Chef Jen&rsquo;s Kitchen works on its own. If you already have a favorite recipe app, you can send your recipes there too.
              </p>
            </div>
          </div>

          <p className="mt-10 text-center text-[22px] md:text-[24px] font-bold" style={{ fontFamily: K.SERIF }}>
            A cooking companion, not another recipe book.
          </p>
          <p className="mt-2 text-center text-[17px]">
            Chef Jen&rsquo;s Kitchen is <strong>coming soon</strong> to iPhone and the web.
          </p>
        </div>
      </section>

      <KitchenFooter />
    </div>
  )
}

function Experience({ icon, title, line, text }: { icon: React.ReactNode; title: string; line: string; text: string }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0">{icon}</span>
        <div>
          <h3 className="text-[22px] font-bold leading-tight">{title}</h3>
          <p className="text-[15px] font-semibold italic" style={{ color: K.ORANGE_TEXT }}>{line}</p>
        </div>
      </div>
      <p className="mt-3 text-[16px] leading-snug">{text}</p>
    </div>
  )
}
