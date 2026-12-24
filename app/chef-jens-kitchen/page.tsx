import type { Metadata } from 'next'
import TrackedLink from '../recipes/TrackedLink'
import DemoVideo from '../show-me-how/DemoVideo'
import { K, KitchenHeader, KitchenFooter, ChatIcon, UtensilsIcon, PrintIcon, SendIcon, EXPERIENCES } from '../components/KitchenChrome'

// Chef Jen's Kitchen — the product page (December 24, 2026). Replaces Show Me How (the old
// MyRecipe Companion recipe demo); /show-me-how now redirects here permanently (next.config.ts).
// Its one job: develop the need for the product. Left, the sales message; right, the commercial.
// GA4: nav_click (menu), kitchen_product_cta_click (experiences and buttons); the commercial, once
// added, reports demo_page_view, demo_video_play and demo_video_complete with video = kitchen_commercial.

const TITLE = 'Chef Jen’s Kitchen — Your AI Cooking Companion'
const DESCRIPTION = 'Stop searching. Start talking. Chef Jen’s Kitchen is a cooking companion you can talk with about anything cooking, with recipes when you want them.'
const SHARE_IMAGE = { url: '/kitchen-home/kitchen-share.jpg', width: 1200, height: 630, alt: 'Chef Jen’s Kitchen — Your AI Cooking Companion' }

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { type: 'website', url: '/chef-jens-kitchen', siteName: 'Chef Jen’s Kitchen', title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE.url] },
}

// THE COMMERCIAL: when the Canva video is ready, put it in public/videos/ (with a poster picture,
// its opening frame) and fill this in, e.g.
//   { src: '/videos/chef-jens-kitchen-commercial.mp4', poster: '/videos/chef-jens-kitchen-commercial-poster.jpg', width: 1080, height: 1920 }
// (width and height: the video's own size, so it's never cropped). Until then the page shows the
// still placeholder.
const COMMERCIAL: { src: string; poster: string; width: number; height: number } | null = null

const ICONS: Record<string, React.ReactNode> = { chat: <ChatIcon />, create: <UtensilsIcon /> }

function CommercialPlaceholder() {
  return (
    <div className="mx-auto w-full max-w-[300px] aspect-[9/16] rounded-3xl border shadow-lg flex flex-col items-center justify-center gap-5 px-6 text-center"
      style={{ borderColor: K.LINE, background: `linear-gradient(180deg, #FFFFFF 0%, ${K.CREAM} 100%)` }}
      role="img" aria-label="Chef Jen’s Kitchen — Your AI Cooking Companion">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/kitchen-home/chef-jens-kitchen-banner.png" alt="" width={1400} height={366} className="w-full h-auto" />
      <p className="text-[18px] font-bold leading-snug" style={{ fontFamily: K.SERIF, color: K.INK }}>Stop searching.<br />Start talking.</p>
    </div>
  )
}

export default function ChefJensKitchenPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: K.CREAM, color: K.INK, fontFamily: K.ROUNDED }}>
      <KitchenHeader page="chef_jens_kitchen" />

      <section style={{ background: `linear-gradient(180deg, ${K.CREAM} 0%, #F5EEE4 100%)` }}>
        <div className="max-w-5xl mx-auto px-5 pt-8 md:pt-14 pb-14 md:pb-20 md:grid md:grid-cols-2 md:gap-12 md:items-center">
          <div className="text-center md:text-left">
            <p className="text-[14px] font-bold tracking-wider uppercase" style={{ color: K.ORANGE_TEXT }}>Chef Jen&rsquo;s Kitchen</p>
            <h1 className="mt-2 text-[36px] leading-[1.1] md:text-[50px] font-bold" style={{ fontFamily: K.SERIF }}>
              Stop searching. Start&nbsp;talking.
            </h1>
            <p className="mt-5 text-[17px] md:text-[19px] leading-relaxed" style={{ color: K.MUTED }}>
              You love to cook, but you&rsquo;re always searching for answers. You find an answer and miss the ideas
              and techniques a real conversation would bring. Chef Jen&rsquo;s Kitchen gives you a cooking companion
              to talk it through with, and recipes when you want them.
            </p>

            <ul className="mt-7 mx-auto md:mx-0 max-w-md space-y-5 text-left">
              {EXPERIENCES.map((x) => (
                <li key={x.key}>
                  <TrackedLink href={x.href} event="kitchen_product_cta_click" params={{ cta: x.key }}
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

            {/* A supporting benefit, not a third experience */}
            <p className="mt-6 mx-auto md:mx-0 max-w-md flex items-center justify-center md:justify-start gap-2 text-[15px] leading-snug" style={{ color: K.MUTED }}>
              <PrintIcon size={18} /><SendIcon size={18} />
              <span>Print, or send to a compatible recipe app. No other app required.</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <TrackedLink href="/#how-it-works" event="kitchen_product_cta_click" params={{ cta: 'see_how_it_works' }}
                className="inline-flex items-center rounded-full px-6 py-3 text-[16px] font-bold text-white shadow-md" style={{ backgroundColor: K.ORANGE }}>
                See How It Works →
              </TrackedLink>
              <TrackedLink href="/meet-chef-jen" event="kitchen_product_cta_click" params={{ cta: 'meet_chef_jen' }}
                className="inline-flex items-center rounded-full border-2 bg-white px-6 py-2.5 text-[16px] font-bold" style={{ borderColor: K.ORANGE, color: K.ORANGE_TEXT }}>
                Meet Chef Jen →
              </TrackedLink>
            </div>
            <p className="mt-4 text-[15px] font-semibold" style={{ color: K.MUTED }}>Coming soon to iPhone &amp; the web</p>
          </div>

          <div className="mt-12 md:mt-0">
            {COMMERCIAL ? (
              <div className="mx-auto" style={{ width: `min(100%, ${COMMERCIAL.width >= COMMERCIAL.height ? 520 : 320}px)` }}>
                <DemoVideo {...COMMERCIAL} name="kitchen_commercial" />
              </div>
            ) : (
              <CommercialPlaceholder />
            )}
          </div>
        </div>
      </section>

      <KitchenFooter />
    </div>
  )
}
