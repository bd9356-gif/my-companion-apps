export const metadata = {
  title: 'Terms of Use | MyCompanionApps',
  description: 'Terms of Use for My Companion Apps and all companion applications.',
}

export default function TermsPage() {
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
        <h1 className="text-2xl font-bold text-stone-800 mb-1" style={{ fontFamily: 'Georgia, serif' }}>Terms of Use</h1>
        <p className="text-xs text-stone-400 mb-8">Last updated: December 2026</p>

        <div className="space-y-7 text-stone-700">

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Agreement to Terms</h2>
            <p className="text-sm leading-relaxed">By downloading or using any My Companion Apps application — including MyRecipe Companion, MyGolf Companion and Chef Jen's Kitchen (on iPhone or the web) — you agree to these Terms of Use. If you do not agree, please do not use our apps.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Use of Our Apps</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>You must be at least 13 years old to use our apps.</li>
              <li>You are responsible for maintaining the security of your account credentials.</li>
              <li>You agree not to misuse our apps, attempt to reverse-engineer them, or use them for any unlawful purpose.</li>
              <li>AI-generated content (recipes, suggestions, responses) is provided for personal use and informational purposes only.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Subscriptions & Payments</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>Subscriptions purchased through Apple In-App Purchase are billed and managed through your Apple ID.</li>
              <li>These subscriptions renew automatically unless cancelled at least 24 hours before the end of the current billing period.</li>
              <li>You can manage or cancel them at any time in your Apple ID account settings.</li>
              <li>Refunds for Apple purchases follow Apple's standard refund policy.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Chef Jen's Kitchen: Credits and Purchases</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>Credits.</strong> Chef Jen's Kitchen uses credits. The app shows what each action costs before you use it: an answer uses 1 credit; creating, changing or resizing a recipe, or creating a recipe picture with Chef Jen, uses 3. Adding your own photo is free. Credits are used only when an action completes. You aren't charged for an answer that fails or is cut short.</li>
              <li><strong>Welcome credits.</strong> New accounts receive 25 free credits, once per account and once per iPhone. They never expire. If eligibility can't be checked at the time, the app tries again later.</li>
              <li><strong>Pay as you go.</strong> Packs of 100 credits are one-time purchases. Purchased credits never expire.</li>
              <li><strong>Subscriptions.</strong> The Monthly Plan ($4.99 a month) and the Annual Plan ($49.99 a year) include 150 credits each month. Plan credits reset at the start of each monthly period and don't roll over. While a plan is active, additional 100-credit packs are offered at a reduced subscriber price.</li>
              <li><strong>Keeping your credits.</strong> Free and purchased credits are kept when you subscribe, cancel, or your plan ends. When a plan ends, its monthly credits end with it.</li>
              <li><strong>Order of use.</strong> Plan credits are used first, then free credits, then purchased credits.</li>
              <li><strong>Payment and refunds.</strong> Purchases are made through Apple and follow Apple's terms and refund policy. If Apple refunds a purchase, the credits it added are removed (never below zero). Credits have no cash value and can't be transferred.</li>
              <li><strong>Deleting your account.</strong> Delete Account removes your credit balance, including unused purchased credits. It doesn't cancel a subscription: cancel it in your Apple ID settings first.</li>
              <li><strong>Changes.</strong> We may change prices or credit costs for future purchases and actions. Credits you already have keep their value.</li>
              <li>Prices are shown in your local currency by the App Store and may vary by country.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Your Content</h2>
            <p className="text-sm leading-relaxed">Content you create in our apps — recipes, notes, photos, conversations, and other personal data — remains yours. You grant us a limited license to store and process your content solely to provide the app's functionality. We do not sell or share your personal content with third parties, except with the service providers listed in our <a href="/privacy" className="text-orange-700 underline hover:text-orange-900">Privacy Policy</a> that help run the apps, or when you choose to share it.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">AI-Generated Content</h2>
            <p className="text-sm leading-relaxed">Our apps use AI (powered by Anthropic's Claude) to generate recipes, suggestions, analysis, and other content. AI-generated content is provided as-is for personal use. We do not guarantee the accuracy, completeness, or suitability of AI-generated content for any specific purpose. Always use your own judgment, particularly for health, medical, or safety-related decisions.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Cooking with Chef Jen's Kitchen</h2>
            <p className="text-sm leading-relaxed mb-2">Chef Jen is an AI cooking companion, not a professional chef, dietitian or doctor. Her answers and recipes can contain mistakes.</p>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li><strong>Check ingredients and allergens yourself.</strong> Read every recipe for anything you or your guests can't eat, including hidden sources such as sauces, broths and spice blends.</li>
              <li><strong>Cook food to safe temperatures.</strong> Follow standard food-safety guidance for meat, poultry, seafood and eggs, and use a food thermometer.</li>
              <li><strong>Use common sense in the kitchen.</strong> If an amount, time, temperature or step looks wrong, don't follow it. Ask Chef Jen or check a trusted source.</li>
              <li><strong>Recipe pictures are illustrations.</strong> Pictures made by Chef Jen are created by AI and may not match how your dish turns out.</li>
              <li><strong>Your own photos.</strong> Only add photos you have the right to use. A photo you add to a recipe goes with it when you send the recipe to another app.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Sending Recipes to Other Apps</h2>
            <ul className="text-sm leading-relaxed space-y-2 list-disc pl-4">
              <li>Send to Recipe App creates a temporary link to the recipe and its picture. Anyone who has the link can open it for 1 hour. Share it only where you want it to go.</li>
              <li>Save the recipe in your recipe app within that hour. After 1 hour, the temporary recipe page and its picture are no longer accessible. They are automatically deleted during our server cleanup process.</li>
              <li>We don't control how other apps save recipes or pictures. Use Save Picture if you want your own copy of the picture.</li>
              <li>Once another app imports a recipe, that app's own terms and privacy policy apply to its copy.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Usage Limits</h2>
            <p className="text-sm leading-relaxed">To keep our apps reliable and affordable, we may limit how much you can use some features, such as the number of recipe pictures per day in Chef Jen's Kitchen. When you reach a limit, the app will tell you. Limits may change over time.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Intellectual Property</h2>
            <p className="text-sm leading-relaxed">The My Companion Apps name, logo, app designs, and all original content created by us are our intellectual property. You may not copy, reproduce, or distribute our apps or branding without written permission.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Disclaimer of Warranties</h2>
            <p className="text-sm leading-relaxed">Our apps are provided "as is" without warranties of any kind. We do not guarantee uninterrupted service, error-free operation, or that the apps will meet your specific requirements. Use of our apps is at your own risk.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Limitation of Liability</h2>
            <p className="text-sm leading-relaxed">To the fullest extent permitted by law, My Companion Apps shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our apps.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Changes to These Terms</h2>
            <p className="text-sm leading-relaxed">We may update these Terms from time to time. Continued use of our apps after changes are posted constitutes your acceptance of the updated Terms.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-stone-800 mb-2">Contact Us</h2>
            <p className="text-sm leading-relaxed">Questions about these Terms? Contact us at: <a href="mailto:support@mycompanionapps.com" className="text-orange-700 underline hover:text-orange-900">support@mycompanionapps.com</a></p>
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
