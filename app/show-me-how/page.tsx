import { permanentRedirect } from 'next/navigation'

// Show Me How (the old MyRecipe Companion "Watch Chef Jen Create a Recipe" demo) was replaced on
// December 24, 2026 by the Chef Jen's Kitchen product page. next.config.ts sends /show-me-how there
// permanently; this is the same redirect, in case that one is ever removed. DemoPage and DemoVideo
// in this folder are still used by the other demo pages and by Meet Chef Jen.
export default function ShowMeHowPage() {
  permanentRedirect('/chef-jens-kitchen')
}
