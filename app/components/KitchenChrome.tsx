// Chef Jen's Kitchen pages (home, product page, Meet Chef Jen): the shared colors, logo,
// menu and footer, so the three pages look and work the same (December 24, 2026).
// GA4: nav_click for the menu and the logo (link_text, destination, source_type = the page).

import TrackedLink from '../recipes/TrackedLink'

export const K = {
  CREAM: '#FBF8F3',          // soft ivory
  INK: '#252A3A',            // deep navy text
  MUTED: '#5E6270',
  LINE: '#ECE5DA',
  GRAY: '#F4EFE7',           // Chef Jen's replies / soft panels
  PEACH: '#FBEEE2',          // the cook's messages
  PEACH_TEXT: '#A9511C',
  ORANGE: '#E07A2F',         // warm orange: icons, buttons
  ORANGE_TEXT: '#B85A1E',    // orange words on ivory (readable)
  ROUNDED: 'ui-rounded, "SF Pro Rounded", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  SERIF: '"New York", "Iowan Old Style", Georgia, "Times New Roman", serif',
}

export const NAV = [
  { label: 'Chef Jen’s Kitchen', href: '/chef-jens-kitchen' },
  { label: 'Recipes', href: '/recipes' },
  { label: 'Questions', href: '/tips' },
  { label: 'Meet Chef Jen', href: '/meet-chef-jen' },
]

/** The Chef Jen's Kitchen logo (links to the home page), then the menu, which stays at the top. */
export function KitchenHeader({ page }: { page: string }) {
  return (
    <>
      <div className="pt-4 pb-3 px-5" style={{ backgroundColor: K.CREAM }}>
        <TrackedLink href="/" event="nav_click" params={{ link_text: 'logo', destination: '/', source_type: page }} className="block mx-auto w-[78%] max-w-[300px] md:max-w-[360px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/kitchen-home/chef-jens-kitchen-banner.png" alt="Chef Jen's Kitchen — Your AI Cooking Companion"
            width={1400} height={366} className="block w-full h-auto" />
        </TrackedLink>
      </div>
      <header className="sticky top-0 z-20 border-y bg-[#FBF8F3]/95 backdrop-blur" style={{ borderColor: K.LINE }}>
        <nav className="max-w-5xl mx-auto px-1 h-12 sm:h-14 flex flex-wrap items-center justify-center gap-x-2.5 min-[375px]:gap-x-3.5 min-[414px]:gap-x-5 gap-y-0 sm:gap-x-10 whitespace-nowrap text-[12px] min-[375px]:text-[13px] min-[414px]:text-[14px] sm:text-[15px] font-semibold" aria-label="Main">
          {NAV.map((n) => (
            <TrackedLink key={n.href} href={n.href} event="nav_click" params={{ link_text: n.label, destination: n.href, source_type: page }}
              className="py-2 hover:underline underline-offset-4" style={{ color: K.INK }}>
              {n.label}
            </TrackedLink>
          ))}
        </nav>
      </header>
    </>
  )
}

export function KitchenFooter() {
  return (
    <footer className="border-t px-4 py-6" style={{ backgroundColor: K.GRAY, borderColor: K.LINE }}>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm" style={{ color: K.MUTED }}>© 2026 MyCompanionApps</p>
        <div className="flex gap-5">
          <a href="/privacy" className="text-sm hover:underline" style={{ color: K.MUTED }}>Privacy</a>
          <a href="/terms" className="text-sm hover:underline" style={{ color: K.MUTED }}>Terms</a>
          <a href="/support" className="text-sm hover:underline" style={{ color: K.MUTED }}>Support</a>
        </div>
      </div>
    </footer>
  )
}

export function ChatIcon({ color = K.ORANGE, size = 26 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17H4a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 4 5.5Z" />
    </svg>
  )
}
export function UtensilsIcon({ color = K.ORANGE, size = 26 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 3v6a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3M7 11v10M17 3c-2 1.5-3 4-3 7h3v11" />
    </svg>
  )
}
export function SendIcon({ color = K.ORANGE, size = 26 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
    </svg>
  )
}
export function PrintIcon({ color = K.ORANGE, size = 22 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z" />
    </svg>
  )
}

/** The two experiences, as on the home page and the product page. */
export const EXPERIENCES = [
  { key: 'chat', title: 'Chat with Chef Jen', line: 'Let’s talk about what’s cooking!', href: '/#talk' },
  { key: 'create', title: 'Create a Recipe', line: 'From your imagination to a recipe.', href: '/#create' },
]
