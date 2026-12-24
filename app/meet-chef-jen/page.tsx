import type { Metadata } from 'next'
import TrackedLink from '../recipes/TrackedLink'
import DemoVideo from '../show-me-how/DemoVideo'
import { K, KitchenHeader, KitchenFooter } from '../components/KitchenChrome'

// Meet Chef Jen (Nov 2026): a short welcome, the Meet Chef Jen video (full screen on phones), then
// the visitor's next steps. Simple. Helpful. Human. — an introduction, not a feature tour.
// December 24, 2026: the Chef Jen's Kitchen home page design — same logo, menu, colors and footer;
// on desktop the welcome and next steps on the left, the video on the right; on phones they stack
// (welcome, video, next steps). The video itself is unchanged.
// GA4: nav_click (menu), kitchen_product_click (Chef Jen's Kitchen →), recipe_collection_click
// (Recipes →), kitchen_homepage_click (How It Works →).

const TITLE = 'Meet Chef Jen — Your AI Cooking Companion | Chef Jen’s Kitchen'
const DESCRIPTION = 'Meet Chef Jen, your personal AI cooking companion. Ask questions, share cooking ideas, and discover how a simple conversation can help in your kitchen.'
const OG_IMAGE = { url: '/meet-chef-jen-og.jpg', width: 1200, height: 630, alt: 'Meet Chef Jen — Your AI Cooking Companion' }

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: 'Meet Chef Jen — Your AI Cooking Companion',
    description: DESCRIPTION,
    images: [OG_IMAGE],
    type: 'website',
    siteName: 'Chef Jen’s Kitchen',
  },
  twitter: { card: 'summary_large_image', title: 'Meet Chef Jen — Your AI Cooking Companion', description: DESCRIPTION, images: [OG_IMAGE.url] },
}

// 002-meet-chef.mp4 (unchanged; the opening image is the "Hi, I'm Chef Jen!" frame).
// GA4: demo_page_view, demo_video_play and demo_video_complete with video = meet_chef_jen.
const VIDEO = { src: '/videos/meet-chef-jen.mp4', poster: '/videos/meet-chef-jen-poster.jpg', width: 720, height: 1278, name: 'meet_chef_jen' }

export default function MeetChefJenPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: K.CREAM, color: K.INK, fontFamily: K.ROUNDED }}>
      <KitchenHeader page="meet_chef_jen" />

      <section style={{ background: `linear-gradient(180deg, ${K.CREAM} 0%, #F5EEE4 100%)` }}>
        <div className="max-w-5xl mx-auto px-5 pt-8 md:pt-14 pb-14 md:pb-20 grid gap-y-6 md:gap-y-8 md:grid-cols-2 md:gap-x-12 md:items-center [grid-template-areas:'intro'_'video'_'next'] md:[grid-template-areas:'intro_video'_'next_video'] md:[grid-template-rows:1fr_1fr]">

          {/* Welcome */}
          <div className="[grid-area:intro] text-center md:text-left md:self-end">
            <h1 className="text-[36px] leading-[1.1] md:text-[50px] font-bold" style={{ fontFamily: K.SERIF }}>
              Meet Chef Jen
            </h1>
            <p className="mt-3 text-[18px] md:text-[20px] leading-snug max-w-md mx-auto md:mx-0" style={{ color: K.MUTED }}>
              Your personal cooking companion. Someone you can talk to about anything&nbsp;cooking.
            </p>
          </div>

          {/* The video: tapping Play on a phone or small tablet opens the full-screen player and
              returns to the page at the end; desktops play it in the page. Never plays automatically.
              Large but sized to the screen height; never cropped. */}
          <div className="[grid-area:video]">
            <div style={{ width: `min(100%, 320px, max(230px, calc((100svh - 300px) * ${(VIDEO.width / VIDEO.height).toFixed(4)})))`, margin: '0 auto' }}>
              <DemoVideo {...VIDEO} />
            </div>
          </div>

          {/* Next steps: into the product, the recipes, and how it works */}
          <div className="[grid-area:next] md:self-start text-center md:text-left">
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <TrackedLink href="/chef-jens-kitchen" event="kitchen_product_click" params={{ source_type: 'meet_chef_jen' }}
                className="inline-flex items-center rounded-full px-6 py-3 text-[16px] font-bold text-white shadow-md" style={{ backgroundColor: K.ORANGE }}>
                Chef Jen&rsquo;s Kitchen →
              </TrackedLink>
              <TrackedLink href="/recipes" event="recipe_collection_click" params={{ source_type: 'meet_chef_jen' }}
                className="inline-flex items-center rounded-full border-2 bg-white px-6 py-2.5 text-[16px] font-bold" style={{ borderColor: K.ORANGE, color: K.ORANGE_TEXT }}>
                Recipes →
              </TrackedLink>
            </div>
            <TrackedLink href="/#how-it-works" event="kitchen_homepage_click" params={{ source_type: 'meet_chef_jen', cta_location: 'below_choices' }}
              className="inline-block mt-4 py-1 text-[16px] font-bold underline underline-offset-4" style={{ color: K.INK }}>
              How It Works →
            </TrackedLink>
            <p className="mt-1 text-[14px]" style={{ color: K.MUTED }}>Chef Jen&rsquo;s Kitchen is coming soon to iPhone and the web.</p>
          </div>
        </div>
      </section>

      <KitchenFooter />
    </div>
  )
}
