// MyCompanionApps.com — home page: Chef Jen's Kitchen (December 2026 redesign; December 23: cleaner
// opening — logo above the navigation, three steps with a line each, a picture of the app; cream look).
// One featured product, Chef Jen's Kitchen — on the App Store for iPhone since January 2027
// (AppStoreButton, GA4 app_store_click). The Kitchen web app isn't public, so nothing here offers it.
// Recipes, cooking tips, Meet Chef Jen, sharing pages, admin and analytics are separate pages and
// are unchanged; this file is only the home page.

import type { Metadata } from 'next'
import DemoVideo from './show-me-how/DemoVideo'
import TrackedLink from './recipes/TrackedLink'
import AppStoreButton from './components/AppStoreButton'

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
  { label: 'Creations', href: '/recipes' },
  { label: 'Questions', href: '/tips' },
  { label: 'Meet Chef Jen', href: '/meet-chef-jen' },
]

function ChatIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H4a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 4 5.5Z" />
    </svg>
  )
}
// each step opens its part of How It Works (they look tappable, so they are)
// December 24: Chat with Chef Jen, Create a Recipe, Your Kitchen Journal (larger icons, a thin line
// between icon and words). Each opens its part of How It Works below.
function ChefHatIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 14.5c-2.5-.3-4.3-2.3-4.3-4.7A4.8 4.8 0 0 1 8.3 5a4.9 4.9 0 0 1 7.4 0 4.8 4.8 0 0 1 5.6 4.8c0 2.4-1.8 4.4-4.3 4.7V20H7z" />
      <path d="M7 17h10" />
    </svg>
  )
}
function JournalIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="2.5" width="14" height="19" rx="2" />
      <path d="M4 6h3.5M4 10h3.5M4 14h3.5M4 18h3.5" />
      <path d="M11 7v4a1.5 1.5 0 0 0 3 0V7M12.5 11v6M17 7c-1 .8-1.5 2-1.5 3.5h1.5V17" />
    </svg>
  )
}

const STEPS = [
  { icon: <ChatIcon size={34} />, text: 'Chat with Chef Jen', sub: 'Let’s talk about what’s cooking!', href: '#talk' },
  { icon: <ChefHatIcon />, text: 'Create a Recipe', sub: 'From imagination to a recipe.', href: '#create' },
  { icon: <JournalIcon />, text: 'Your Kitchen Journal', sub: 'Every Question. Every Creation.', href: '#journal' },
]

/** A picture of the app: a phone showing a short conversation and the recipe card it made. */
/** One phone screen for the stacked picture. */
function Phone({ title, children, className = '', style }: { title: string; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute w-[210px] rounded-[34px] p-2 shadow-xl ${className}`} style={{ backgroundColor: INK, ...style }}>
      <div className="rounded-[27px] bg-white overflow-hidden h-[400px]">
        <div className="flex justify-center pt-2 pb-1"><div className="h-4 w-20 rounded-full" style={{ backgroundColor: INK }} /></div>
        <p className="text-center text-[12px] font-bold pb-1.5 border-b" style={{ borderColor: LINE }}>{title}</p>
        <div className="p-2.5 space-y-2 text-[11.5px] leading-snug text-left">{children}</div>
      </div>
    </div>
  )
}

/** The picture of the app (Dec 24): three phones — Chat (left), Create a Recipe (front), Your Kitchen Journal (right). */
function PhoneStack() {
  return (
    <div className="w-[460px] h-[430px] relative origin-top scale-[0.62] -mb-[163px] min-[360px]:scale-[0.76] min-[360px]:-mb-[103px] min-[414px]:scale-[0.85] min-[414px]:-mb-[65px] sm:scale-100 sm:mb-0 md:scale-[0.72] md:-mb-[120px] lg:scale-100 lg:mb-0 left-1/2 -translate-x-1/2"
      role="img" aria-label="Chef Jen’s Kitchen on iPhone: a conversation, the recipe it made, and your Kitchen Journal">
      {/* left: Chat with Chef Jen */}
      <Phone title="Chat with Chef Jen" className="left-0 top-8 -rotate-6 opacity-95">
        <p className="ml-6 rounded-2xl px-2.5 py-1.5 font-medium" style={{ backgroundColor: PEACH, color: PEACH_TEXT }}>My white wine pan sauce keeps breaking. What am I doing wrong?</p>
        <p className="mr-6 rounded-2xl px-2.5 py-1.5" style={{ backgroundColor: GRAY }}>Usually the pan&rsquo;s too hot. Take it off the heat and add the butter a little at a time.</p>
        <p className="ml-6 rounded-2xl px-2.5 py-1.5 font-medium" style={{ backgroundColor: PEACH, color: PEACH_TEXT }}>That helps! Can you make me a recipe with chicken?</p>
      </Phone>
      {/* right: Your Kitchen Journal */}
      <Phone title="Your Kitchen Journal" className="right-0 top-8 rotate-6 opacity-95">
        <div className="flex flex-wrap gap-1 text-[10px] font-semibold">
          <span className="rounded-full px-2 py-0.5 text-white" style={{ backgroundColor: ORANGE }}>Conversations</span>
          <span className="rounded-full px-2 py-0.5" style={{ backgroundColor: GRAY }}>Creations</span>
          <span className="rounded-full px-2 py-0.5" style={{ backgroundColor: GRAY }}>Favorites</span>
        </div>
        <p className="pt-1 text-[10px] font-bold tracking-wider" style={{ color: MUTED }}>DECEMBER</p>
        <p className="font-semibold">Fixing a broken pan sauce</p>
        <p className="font-semibold">Ideas for Christmas Eve fish</p>
        <p className="font-semibold">Weeknight soup swaps</p>
      </Phone>
      {/* front: Create a Recipe */}
      <Phone title="Create a recipe" className="left-1/2 -translate-x-1/2 top-0 z-10 shadow-2xl">
        <p className="mr-6 rounded-2xl px-2.5 py-1.5" style={{ backgroundColor: GRAY }}>Let&rsquo;s make white wine chicken with shallots. Here&rsquo;s your card.</p>
        <div className="rounded-2xl border p-2.5" style={{ borderColor: LINE }}>
          <p className="text-[9px] font-bold tracking-wider" style={{ color: ORANGE_TEXT }}>RECIPE CARD</p>
          <p className="mt-0.5 text-[14px] font-bold leading-snug" style={{ fontFamily: SERIF }}>White Wine Chicken with Shallots</p>
          <p className="mt-0.5 text-[10px]" style={{ color: MUTED }}>Serves 4 · Prep 10 min · Cook 20 min</p>
          <p className="mt-1.5 text-[10.5px]" style={{ color: MUTED }}>Chicken thighs · shallots · garlic · dry white wine · butter · thyme</p>
          <p className="mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-white" style={{ backgroundColor: ORANGE }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" /></svg>
            Send to Recipe App
          </p>
        </div>
      </Phone>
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
      <section className="overflow-x-clip" style={{ background: `linear-gradient(180deg, ${CREAM} 0%, #F5EEE4 100%)` }}>
        <div className="max-w-5xl mx-auto px-5 pt-8 md:pt-14 pb-12 md:pb-16 md:grid md:grid-cols-2 md:gap-12 md:items-center">
          <div className="@container text-center md:text-left">
            {/* Always two lines: the size follows the column's width (smaller on narrow windows and phones) */}
            <h1 className="leading-[1.15] font-bold" style={{ fontFamily: SERIF, fontSize: 'clamp(20px, 7cqi, 40px)' }}>
              Where Great Cooking Begins<br /> with a Conversation.
            </h1>
            <p className="mt-5 text-[21px] md:text-[24px] font-bold italic" style={{ color: ORANGE_TEXT }}>
              Built for Your Favorite Recipe App.
            </p>
            <p className="mt-2 text-[17px] md:text-[19px] leading-snug" style={{ color: MUTED }}>
              Create a recipe with Chef Jen and send it directly to the recipe app you already love. No need to replace&nbsp;it.
            </p>

            <ul className="mt-7 mx-auto md:mx-0 max-w-md space-y-5 text-left">
              {STEPS.map((s) => (
                <li key={s.text}>
                  <a href={s.href} className="group flex items-center gap-4" style={{ color: INK }}>
                    <span className="w-10 flex justify-center shrink-0">{s.icon}</span>
                    <span className="self-stretch w-px my-1 shrink-0" style={{ backgroundColor: '#E4D3BF' }} aria-hidden="true" />
                    <span className="flex-1">
                      <span className="block text-[18px] font-bold group-hover:underline underline-offset-4">{s.text}</span>
                      <span className="block mt-0.5 text-[15px] leading-snug" style={{ color: MUTED }}>{s.sub}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8"><AppStoreButton location="home_opening" /></div>
            <p className="mt-2 text-[14px]" style={{ color: MUTED }}>Free to download on iPhone.</p>
            <TrackedLink href="#discover" event="home_cta_click" params={{ cta: 'discover', cta_location: 'opening' }} className="mt-3 inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 min-[375px]:px-7 py-3.5 text-[15.5px] min-[375px]:text-[17px] font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: ORANGE }}>
              Discover Chef Jen&rsquo;s Kitchen
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
            </TrackedLink>
          </div>

          <div className="mt-12 md:mt-0">
            <PhoneStack />
          </div>
        </div>
      </section>

      {/* ── Discover Chef Jen's Kitchen: the introduction video (Dec 27) ─── */}
      <section id="discover" className="scroll-mt-16" style={{ backgroundColor: '#F4F1EB' }}>
        <div className="max-w-5xl mx-auto px-5 py-12 md:py-16 md:grid md:grid-cols-2 md:gap-12 md:items-center">
          <div className="text-center md:text-left">
            <h2 className="text-[28px] md:text-[34px] font-bold leading-tight">Discover Chef Jen&rsquo;s Kitchen</h2>
            <p className="mt-3 text-[18px] md:text-[20px] leading-snug" style={{ color: MUTED }}>
              What if you could stop searching and start&nbsp;talking?
            </p>
            <TrackedLink href="#how-it-works" event="home_cta_click" params={{ cta: 'see_how_it_works', cta_location: 'discover' }} className="hidden md:inline-flex mt-7 items-center gap-2 rounded-full px-6 py-3 text-[16px] font-bold text-white shadow-md" style={{ backgroundColor: ORANGE }}>
              See How It Works ↓
            </TrackedLink>
          </div>
          <div className="mt-8 md:mt-0 mx-auto w-full max-w-[300px] md:max-w-[340px] lg:max-w-[360px]" style={{ filter: 'drop-shadow(0 6px 14px rgba(37,42,58,0.16))' }}>
            <DemoVideo src="/videos/01-kitchen.mp4" poster="/videos/01-kitchen-poster.jpg" width={720} height={1280}
              name="kitchen_intro" pageView={false} resetOnEnd clip={INTRO_CLIP} playTop="66%" />
          </div>
          <div className="mt-8 text-center md:hidden">
            <TrackedLink href="#how-it-works" event="home_cta_click" params={{ cta: 'see_how_it_works', cta_location: 'discover' }} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[16px] font-bold text-white shadow-md" style={{ backgroundColor: ORANGE }}>
              See How It Works ↓
            </TrackedLink>
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section id="how-it-works" className="scroll-mt-16 bg-white">
        <div className="max-w-5xl mx-auto px-5 py-12 md:py-16">
          <h2 className="text-center text-[28px] md:text-[34px] font-bold">How Chef Jen&rsquo;s Kitchen Works</h2>
          <p className="text-center mt-2 text-[17px]" style={{ color: MUTED }}>Chat. Create. Keep it all in your journal.</p>

          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {/* Chat with Chef Jen */}
            <li id="talk" className="scroll-mt-20 rounded-3xl border p-5 flex flex-col" style={{ borderColor: LINE, backgroundColor: CREAM }}>
              <Step icon={<ChatIcon size={34} />} title="Chat with Chef Jen" line="Let’s talk about what’s cooking!"
                text="Ask Chef Jen anything about cooking: techniques, ingredients, swaps, or what to make tonight." />
              {/* the demonstration video (Dec 27), lined up with the other two at the bottom of the card */}
              <div className="mt-auto pt-5 mx-auto w-full max-w-[300px]" style={{ filter: 'drop-shadow(0 6px 14px rgba(37,42,58,0.18))' }}>
                <DemoVideo src="/videos/02-kitchen-chat.mp4" poster="/videos/02-kitchen-chat-poster.jpg" width={720} height={1450}
                  name="kitchen_chat" pageView={false} resetOnEnd clip={PHONE_CLIP} />
              </div>
            </li>

            {/* Create a Recipe */}
            <li id="create" className="scroll-mt-20 rounded-3xl border p-5 flex flex-col" style={{ borderColor: LINE, backgroundColor: CREAM }}>
              <Step icon={<ChefHatIcon />} title="Create a Recipe" line="From imagination to a recipe."
                text="Tell Chef Jen what you’d like to make. Change anything, then send it to the recipe app you already use." />
              {/* the demonstration video (Dec 27), lined up with the other two at the bottom of the card */}
              <div className="mt-auto pt-5 mx-auto w-full max-w-[300px]" style={{ filter: 'drop-shadow(0 6px 14px rgba(37,42,58,0.18))' }}>
                <DemoVideo src="/videos/02-kitchen-create.mp4" poster="/videos/02-kitchen-create-poster.jpg" width={720} height={1450}
                  name="kitchen_create" pageView={false} resetOnEnd clip={PHONE_CLIP} />
              </div>
            </li>

            {/* Your Kitchen Journal */}
            <li id="journal" className="scroll-mt-20 rounded-3xl border p-5 flex flex-col" style={{ borderColor: LINE, backgroundColor: CREAM }}>
              <Step icon={<JournalIcon />} title="Your Kitchen Journal" line="Every Question. Every Creation."
                text="Your conversations and creation history are organized by month. Mark your favorite answers and find them anytime." />
              {/* the demonstration video (Dec 27), lined up with the other two at the bottom of the card */}
              <div className="mt-auto pt-5 mx-auto w-full max-w-[300px]" style={{ filter: 'drop-shadow(0 6px 14px rgba(37,42,58,0.18))' }}>
                <DemoVideo src="/videos/04-kitchen-journal.mp4" poster="/videos/04-kitchen-journal-poster.jpg" width={720} height={1450}
                  name="kitchen_journal" pageView={false} resetOnEnd clip={PHONE_CLIP} />
              </div>
            </li>
          </ol>

          <div className="mt-10 text-center">
            <p className="text-[17px]">Just imagine what you and Chef Jen could create together.</p>
            <div className="mt-4"><AppStoreButton location="home_how_it_works" /></div>
            <p className="mt-2 text-[14px]" style={{ color: MUTED }}>Free to download on iPhone.</p>
          </div>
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

// The demonstration videos have a black background around the phone: trim just those black corners
// (the phone and its screen are never cut). Measured on the 720 × 1450 videos.
// The introduction video: keep everything inside its orange border (the plain margin around it is trimmed).
const INTRO_CLIP = 'inset(2.4% 8.8% round 7% / 4%)'
const PHONE_CLIP = 'inset(1% 2.3% round 15% / 7.5%)'

function Step({ icon, title, line, text }: { icon: React.ReactNode; title: string; line: string; text: string }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="w-10 flex justify-center shrink-0">{icon}</span>
        <span className="self-stretch w-px shrink-0" style={{ backgroundColor: '#E4D3BF' }} aria-hidden="true" />
        <div>
          <h3 className="text-[20px] font-bold leading-tight">{title}</h3>
          <p className="text-[14px] leading-snug" style={{ color: MUTED }}>{line}</p>
        </div>
      </div>
      <p className="mt-3 text-[16px] leading-snug">{text}</p>
    </div>
  )
}
