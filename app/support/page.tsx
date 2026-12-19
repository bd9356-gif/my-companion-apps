export const metadata = {
  title: 'Support | MyCompanionApps',
  description: 'Support for MyRecipe Companion, MyGolf Companion, NET AI Companion and Chef Jen\'s Kitchen.',
}

export default function SupportPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f0e8', fontFamily: 'Georgia, serif' }}>
      <header style={{ backgroundColor: '#f5f0e8', borderBottom: '1px solid #e0d8c8' }}>
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <a href="/" className="text-sm text-stone-500 hover:text-stone-700">← Back</a>
          <span className="text-stone-300">|</span>
          <span className="text-sm font-semibold text-stone-700" style={{ fontFamily: 'Georgia, serif' }}>🌿 MyCompanionApps</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-10 pb-16">
        <h1 className="text-2xl font-bold text-stone-800 mb-1" style={{ fontFamily: 'Georgia, serif' }}>Support</h1>
        <p className="text-xs text-stone-400 mb-8">MyRecipe Companion &middot; MyGolf Companion &middot; NET AI Companion &middot; Chef Jen's Kitchen</p>

        <div className="space-y-7 text-stone-700">

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Contact Us</h2>
            <p className="text-sm leading-relaxed">
              Need help, have a question, or found something that isn't working right?
              Reach out at{' '}
              <a href="mailto:support@mycompanionapps.com" className="text-orange-700 underline hover:text-orange-900">
                support@mycompanionapps.com
              </a>
              . We typically respond within 1–2 business days.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Managing Your Subscription</h2>
            <p className="text-sm leading-relaxed">For apps with a subscription, you can manage or cancel it anytime from within the app (More → Manage Subscription), or through your device's Settings → your name → Subscriptions.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Deleting Your Account</h2>
            <p className="text-sm leading-relaxed mb-2">In MyRecipe Companion, Delete Account permanently deletes your account and its data. Because Chef Jen's Kitchen uses the same account, this also deletes your Kitchen information. In MyGolf Companion, Delete Account removes your golf data. To remove your sign-in record too, email us at the address above.</p>
            <p className="text-sm leading-relaxed mb-2">In Chef Jen's Kitchen:</p>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>One conversation:</strong> open your Kitchen Journal and choose Delete on that conversation. This removes its messages, bookmarks, Recipe History and any recipe you were working on in it.</li>
              <li><strong>Only your Kitchen information:</strong> email <a href="mailto:support@mycompanionapps.com" className="text-orange-700 underline hover:text-orange-900">support@mycompanionapps.com</a> from the email address you sign in with. Your MyRecipe Companion collection isn't affected.</li>
              <li><strong>Your entire account:</strong> use Delete Account in MyRecipe Companion, or email us.</li>
              <li><strong>Pictures from recipes you sent:</strong> they stay so they keep showing in the app you sent them to. Email us to have them removed. If the recipe was sent more than 24 hours ago, include the picture's web address.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Chef Jen's Kitchen Help</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>iPhone and web:</strong> Sign in with the same account on both, and your conversations and Journal are the same on each.</li>
              <li><strong>Sending a recipe to your recipe app:</strong> Choose Send to Recipe App on a recipe. The link works for 24 hours, so send it to your recipe app right away. The recipe's picture stays available so it keeps showing in that app.</li>
              <li><strong>Removing a sent picture:</strong> Email us the recipe's name. If it was sent more than 24 hours ago, include the picture's web address.</li>
              <li><strong>Signing out:</strong> Use Sign out at the bottom of the home screen. On a shared computer, always sign out when you're done.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Your Privacy</h2>
            <p className="text-sm leading-relaxed">Your recipes, golf rounds, journal entries, conversations with Chef Jen, and photos are private to your account unless you choose to share them, for example by sending a recipe to another app. See our <a href="/privacy" className="text-orange-700 underline hover:text-orange-900">Privacy Policy</a> for full details.</p>
          </section>

        </div>
      </main>

      <footer className="border-t border-stone-200 px-4 py-5" style={{ backgroundColor: '#ede8df' }}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <p className="text-xs text-stone-400">© 2026 MyCompanionApps</p>
          <div className="flex gap-4">
            <a href="/privacy" className="text-xs text-stone-400 hover:text-stone-600">Privacy</a>
            <a href="/terms" className="text-xs text-stone-400 hover:text-stone-600">Terms</a>
            <a href="/support" className="text-xs text-stone-400 hover:text-stone-600">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
