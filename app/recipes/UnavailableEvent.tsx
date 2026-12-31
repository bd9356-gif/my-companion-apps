'use client'
// Safety net (Phase 1 switch-over, Dec 31 2026): GA4 event recipe_unavailable_view when someone
// opens a recipe link that isn't Shared (or no longer exists). recipe_ref is the recipe's address
// (its name) so Bill can find it in /admin and switch Shared on — the same link then works again.
import { useEffect } from 'react'

declare global { interface Window { gtag?: (...args: unknown[]) => void } }

export default function UnavailableEvent({ recipeRef }: { recipeRef?: string }) {
  useEffect(() => {
    window.gtag?.('event', 'recipe_unavailable_view', { recipe_ref: recipeRef || '', page_path: window.location.pathname })
  }, [recipeRef])
  return null
}
