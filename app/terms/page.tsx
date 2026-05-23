export const metadata = { title: "Terms of Service — JobFit AI" };

export default function Terms() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16 prose prose-neutral">
      <h1>Terms of Service</h1>
      <p>Last updated: {new Date().toISOString().slice(0, 10)}</p>
      <p>
        By using JobFit AI (&quot;the Service&quot;), you agree to these terms. The Service generates AI-assisted writing
        to help you craft cover letters. You are responsible for reviewing and editing all output before submitting it
        to any employer or third party.
      </p>
      <h2>License</h2>
      <p>Content you generate is yours to use. The underlying software and brand remain ours.</p>
      <h2>Acceptable use</h2>
      <p>
        You agree not to use the Service to submit false employment information, impersonate others, or violate any
        applicable law. We may suspend access for misuse.
      </p>
      <h2>No guarantees</h2>
      <p>
        The Service is provided &quot;as is.&quot; We do not guarantee interview offers, employment, ranking, traffic, or
        revenue outcomes. AI output may contain errors; you must review it.
      </p>
      <h2>Payments and refunds</h2>
      <p>All sales are final except where required by law.</p>
      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, our aggregate liability is limited to the amount you paid for the
        Service in the last 12 months.
      </p>
      <h2>Changes</h2>
      <p>We may update these terms; continued use constitutes acceptance.</p>
      <h2>Contact</h2>
      <p>See the contact page for how to reach us.</p>
    </main>
  );
}
