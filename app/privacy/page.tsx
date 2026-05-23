export const metadata = { title: "Privacy Policy — JobFit AI" };

export default function Privacy() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 prose prose-neutral">
      <h1>Privacy Policy</h1>
      <p>Last updated: {new Date().toISOString().slice(0, 10)}</p>
      <p>
        We respect your privacy. This page describes what JobFit AI collects, how it is used, and your choices.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Content you paste</strong> (resume, job description) is sent to our AI provider (Anthropic) to
          generate your cover letter. We do not store this content on our servers.
        </li>
        <li>
          <strong>Local browser storage</strong> tracks your free-trial usage and whether you have purchased
          unlimited access. This data stays on your device.
        </li>
        <li>
          <strong>Payment processing</strong> is handled by Stripe. We never see or store your card details.
        </li>
        <li>
          <strong>Anonymous analytics</strong> (page views, basic events) may be collected to improve the product.
        </li>
      </ul>
      <h2>Third-party processors</h2>
      <ul>
        <li>Anthropic — AI text generation</li>
        <li>Stripe — payment processing</li>
        <li>Hosting provider — request serving</li>
      </ul>
      <h2>Your rights</h2>
      <p>
        You can clear your local data at any time by clearing your browser storage. For payment-related data
        requests, contact Stripe or us via the contact page.
      </p>
      <h2>Cookies</h2>
      <p>
        We use only essential local storage required for the product to work. We do not set tracking cookies for
        advertising.
      </p>
      <h2>Children</h2>
      <p>JobFit AI is not intended for users under 16.</p>
      <h2>Contact</h2>
      <p>See the contact page.</p>
    </main>
  );
}
