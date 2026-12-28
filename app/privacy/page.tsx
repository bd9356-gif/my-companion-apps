export const metadata = {
  title: 'Privacy Policy | MyCompanionApps',
  description: 'Privacy Policy for My Companion Apps and all companion applications.',
}

export default function PrivacyPage() {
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
        <h1 className="text-2xl font-bold text-stone-800 mb-1" style={{ fontFamily: 'Georgia, serif' }}>Privacy Policy</h1>
        <p className="text-xs text-stone-400 mb-8">Last updated: December 2026</p>

        <div className="space-y-7 text-stone-700">

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Overview</h2>
            <p className="text-sm leading-relaxed">My Companion Apps ("we", "our", or "us") builds a suite of AI-powered companion applications, including MyRecipe Companion, MyGolf Companion and Chef Jen's Kitchen. Chef Jen's Kitchen is available as an iPhone app and on the web. This Privacy Policy applies to all My Companion Apps applications and websites, and explains how we collect, use, and protect your information. Where an app works differently, it has its own section below.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Information We Collect</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>Account information:</strong> When you sign in with Apple or Google, we collect your name and email address. The Chef Jen's Kitchen iPhone app asks Apple only for your email address.</li>
              <li><strong>App content:</strong> Content you create in our apps — recipes, notes, golf rounds, journal entries, photos, and your conversations with Chef Jen — is stored in your account.</li>
              <li><strong>Usage data:</strong> We collect basic usage information (feature usage counts, subscription tier) to operate and improve our apps. In Chef Jen's Kitchen we also keep a record of each AI request made for your account, such as a reply or a recipe picture, and its estimated cost. This helps us run the service and set fair limits.</li>
              <li><strong>Device information:</strong> Standard device and OS information collected by Apple for crash reporting and analytics.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">How We Use Your Information</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>To provide and operate each companion app and its features</li>
              <li>To power AI features (Chef Jen, personalized recommendations, and other AI assistants) via the Anthropic Claude API</li>
              <li>To sync your content and preferences across your devices</li>
              <li>To process subscription payments via Apple In-App Purchase and RevenueCat</li>
              <li>To improve app features and fix issues</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Data Storage & Security</h2>
            <p className="text-sm leading-relaxed">Your data is stored securely using Supabase. Your personal content — recipes, golf data, notes, conversations, and photos — is private to your account unless you choose to share it. Some features let you share on purpose. For example, Chef Jen's Kitchen can send a recipe to another app, as explained below. We use industry-standard encryption for data in transit and at rest.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Third-Party Services</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>Apple Sign In:</strong> Used for authentication across all apps.</li>
              <li><strong>Google OAuth:</strong> Optional sign-in method. Governed by Google's privacy policy.</li>
              <li><strong>Anthropic Claude AI:</strong> Powers AI features. Relevant content is sent to Anthropic's API to generate responses. In Chef Jen's Kitchen, this includes your messages and the conversation so far.</li>
              <li><strong>RevenueCat:</strong> Manages in-app purchases and subscriptions. In Chef Jen's Kitchen it receives your Kitchen account ID (a random identifier, not your name or email) and the purchase details Apple reports.</li>
              <li><strong>Apple DeviceCheck:</strong> Used by Chef Jen's Kitchen to give welcome credits once per iPhone, as described below.</li>
              <li><strong>OpenAI:</strong> Used for AI image generation features where available. In Chef Jen's Kitchen, the recipe's title and description are sent to OpenAI to create the recipe picture.</li>
              <li><strong>Supabase:</strong> Secure cloud database for storing your personal app data and recipe pictures.</li>
              <li><strong>Vercel:</strong> Hosts our websites and the servers our apps connect to.</li>
              <li><strong>Google Analytics:</strong> Counts visits to our website, mycompanionapps.com.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Chef Jen's Kitchen</h2>
            <p className="text-sm leading-relaxed mb-2">Chef Jen's Kitchen works the same way on iPhone and on the web, with one account and one set of data.</p>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">What Kitchen keeps</h3>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>Your conversations with Chef Jen: your messages, her replies, and each conversation's title.</li>
              <li>Messages you bookmark, and notes you save.</li>
              <li>Your Recipe History: a short record of recipes you created, printed or sent (the title and what happened, not the full recipe).</li>
              <li>Recipe pictures: pictures Chef Jen creates with AI, and photos you choose to add to a recipe yourself (see "Your own photos" below).</li>
              <li>Your credits: your balance (plan, free and purchased credits), and a record of credits added and used.</li>
              <li>Your plan and purchases: which plan or pack you bought, when, its status and renewal date, as reported by Apple through RevenueCat.</li>
              <li>A record of AI use for your account, as described above.</li>
            </ul>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">How Kitchen uses AI</h3>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>We ask first.</strong> Before you can use Chef Jen, Kitchen explains which outside AI services it uses and asks for your OK. Nothing is sent to them until you agree. Your agreement is saved with your account, and you can review it anytime under <strong>AI Services</strong> at the bottom of Kitchen's home page.</li>
              <li>When you send a message, your message, the conversation so far, and any recipe or note you're discussing go to Anthropic (Claude) so Chef Jen can reply.</li>
              <li>When you ask Chef Jen for a recipe picture, the recipe's title and description go to OpenAI to create the image.</li>
              <li>Your own photos are never sent to Anthropic, OpenAI or any other AI service.</li>
              <li>Your name and email address are not sent to either service.</li>
              <li>AI replies can be wrong. See our <a href="/terms" className="text-orange-700 underline hover:text-orange-900">Terms of Use</a> for food-safety guidance.</li>
            </ul>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">Your own photos</h3>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>You can add a photo to a recipe from your photo library or camera. You choose the photo; Kitchen doesn't look through your library.</li>
              <li>The app makes a smaller copy (about 1024 pixels on its longest side) and uploads only that copy. It's stored privately with your account, like Chef Jen's pictures.</li>
              <li>It's used only to show, print and send that recipe. It isn't used to train AI and isn't shared with any AI service.</li>
              <li>It's deleted when the recipe is discarded (when you leave its conversation), when you delete the conversation, or when you use Delete Account. If you send the recipe to another app, a copy is published with it, as described next.</li>
            </ul>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">Sending a recipe to another app</h3>
            <p className="text-sm leading-relaxed mb-2">When you choose <strong>Send to Recipe App</strong>, we create a web page for that recipe so your recipe app can import it.</p>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>Anyone who has the link can open that page and its picture for <strong>1 hour</strong>. After 1 hour, the temporary recipe page and its picture are no longer accessible. They are automatically deleted during our server cleanup process.</li>
              <li>The page contains only the recipe and its picture, nothing from your conversation or account.</li>
              <li>Once another app imports the recipe, that app's own privacy policy covers whatever it saves.</li>
              <li>Pictures previously exported under our earlier sharing system may remain available until removed through account deletion or by contacting <a href="mailto:support@mycompanionapps.com" className="text-orange-700 underline hover:text-orange-900">support@mycompanionapps.com</a>. To request removal, email us and include the picture's web address, since an older picture can't always be matched to an account. Once removed, it may stop showing in an app that imported it.</li>
            </ul>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">Signing in on the website</h3>
            <p className="text-sm leading-relaxed mb-2">The website keeps you signed in by storing a sign-in token in your browser on that device. Signing out removes it. The Kitchen website doesn't use advertising cookies.</p>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">Purchases and credits</h3>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>Purchases are made through Apple. We never see your card or payment details.</li>
              <li>RevenueCat, our purchase service, tells our server which product you bought, when, and its status, so we can add your credits. It identifies you by your Kitchen account ID, not your name or email.</li>
              <li>We keep your credit balance, a record of credits added and used, and the purchase events we receive.</li>
            </ul>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">Welcome credits and your iPhone</h3>
            <p className="text-sm leading-relaxed mb-2">To give welcome credits only once per iPhone, Kitchen uses Apple's DeviceCheck service.</p>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>When welcome credits are checked, the app asks Apple for a device token for this iPhone and sends it to our server. Our server uses it only to ask Apple whether welcome credits were already given on this iPhone, and to tell Apple once they have been. We don't store the token.</li>
              <li>Apple keeps that yes/no marker for our app on this device. We don't link it to your name or email. Apple's handling of DeviceCheck is covered by <a href="https://www.apple.com/legal/privacy/" className="text-orange-700 underline hover:text-orange-900">Apple's privacy policy</a>.</li>
              <li>Kitchen also saves a small note in this iPhone's keychain that welcome credits were given. It's kept on this iPhone only and isn't synced to iCloud.</li>
            </ul>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">How long Kitchen keeps your information</h3>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>Conversations, bookmarks and Recipe History:</strong> until you delete the conversation or your account is deleted.</li>
              <li><strong>A recipe you're working on:</strong> discarded when you leave its conversation or delete it. Your Recipe History keeps only the short record.</li>
              <li><strong>Sent recipes (page and picture):</strong> After 1 hour, the temporary recipe page and its picture are no longer accessible. They are automatically deleted during our server cleanup process. Pictures previously exported under our earlier sharing system may remain available until removed through account deletion or by contacting <a href="mailto:support@mycompanionapps.com" className="text-orange-700 underline hover:text-orange-900">support@mycompanionapps.com</a>.</li>
              <li><strong>Your agreement to the AI services:</strong> until you use Delete Account. If you come back, you'll be asked again.</li>
              <li><strong>Records of AI use:</strong> kept for accounting. They don't contain your messages. If your account is deleted, they're kept without your name.</li>
              <li><strong>Your own photos:</strong> until the recipe is discarded, its conversation is deleted, or you use Delete Account (sent copies as described above).</li>
              <li><strong>Credit balance, plan and purchase events:</strong> until you use Delete Account. Records of credits added and used are then kept for accounting, without your name, account ID or store identifiers.</li>
            </ul>
            <h3 className="text-sm font-bold text-stone-800 mt-5 mb-2">Deleting your Kitchen information</h3>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>One conversation:</strong> delete it from your Kitchen Journal. This removes its messages, bookmarks, Recipe History and any recipe you were working on in it.</li>
              <li><strong>Delete Account in Chef Jen's Kitchen:</strong> tap <strong>Delete Account</strong> at the bottom of Kitchen's home page, on iPhone or the web. This permanently deletes all your Kitchen conversations, bookmarks, notes, Recipe History, recipes and recipe pictures, including the pictures of recipes you've sent to other apps (they'll stop showing there), and your agreement to the AI services.
                <ul className="list-[circle] pl-5 mt-2 space-y-1">
                  <li>If you don't use MyRecipe Companion, your sign-in account is deleted too. If you signed in with Apple on iPhone, Kitchen's Sign in with Apple access is also revoked.</li>
                  <li>If you also use MyRecipe Companion, your sign-in and your MyRecipe recipes are kept. To delete those as well, use Delete Account in MyRecipe Companion.</li>
                </ul>
              </li>
              <li><strong>Your entire account:</strong> Chef Jen's Kitchen and MyRecipe Companion use the same account. <strong>Delete Account in MyRecipe Companion deletes the whole account, including your Kitchen information.</strong> If you do this, email us as well if you want pictures from sent recipes removed. You can also email us to delete your entire account.</li>
              <li><strong>Recipes sent before December 20, 2026:</strong> some of these pictures can't be traced to your account. To have one removed, email <a href="mailto:support@mycompanionapps.com" className="text-orange-700 underline hover:text-orange-900">support@mycompanionapps.com</a> with its web address.</li>
              <li>In every case, records of AI use and of credits added and used are kept without your name, as described above.</li>
              <li><strong>Purchases and subscriptions:</strong> Delete Account removes your credit balance (including unused purchased credits), your plan record and the purchase events we received. It doesn't cancel a subscription; cancel it in your Apple ID settings. Apple keeps its own record of your purchases, and RevenueCat keeps its purchase record under your Kitchen account ID (not your name or email); email us to have the RevenueCat record deleted.</li>
              <li><strong>Welcome credits:</strong> the marker Apple keeps for this iPhone, and the note in this iPhone's keychain, aren't removed by Delete Account, so welcome credits aren't given again on the same iPhone.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Your Rights</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>In MyRecipe Companion, you can delete your account and its data from within the app. Because Chef Jen's Kitchen uses the same account, this also deletes your Kitchen information.</li>
              <li>In MyGolf Companion, Delete Account removes your golf data. To remove your sign-in record too, email us.</li>
              <li>In Chef Jen's Kitchen, use Delete Account at the bottom of the home page, on iPhone or the web. See "Deleting your Kitchen information" above.</li>
              <li>You can contact us to request data export or deletion</li>
              <li>You can manage subscriptions purchased through Apple at any time in your Apple ID settings</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Children's Privacy</h2>
            <p className="text-sm leading-relaxed">My Companion Apps are not directed at children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us immediately.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Changes to This Policy</h2>
            <p className="text-sm leading-relaxed">We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the date at the top of this page. Continued use of our apps after changes constitutes acceptance of the updated policy.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Contact Us</h2>
            <p className="text-sm leading-relaxed">Questions about this policy or your data? Contact us at: <a href="mailto:support@mycompanionapps.com" className="text-orange-700 underline hover:text-orange-900">support@mycompanionapps.com</a></p>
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
