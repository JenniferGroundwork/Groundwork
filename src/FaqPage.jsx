const DARK_GREEN = "#2D4537";
const MOCHA      = "#6B4F3A";
const TEXT_MID   = "#4A4A4A";
const LIME_CTA   = "#D4E89A";

// FAQ content. The page also turns this into FAQPage structured data for search engines.
export const FAQS = [
  ["What's the investment?", "Every build is priced on its own, based on how many pieces we're building and how much setup your tools need. You'll get a fixed price in writing, in CAD, with your outline, before anything starts, and it won't change unless you agree to a change in scope. A 50% deposit is due when we start and the balance at handoff, by e-Transfer."],
  ["What happens after the discovery call?", "I come back to you with a written outline: what I heard, where I think we should go, and a draft of what the finished pieces will look like, so you have something real to look through. Take your time with it. For larger or more complex operations, a Systems Walkthrough may come first."],
  ["Can the scope change once we start?", "Sometimes. As I learn more about how your business runs, I may find something that changes the plan. If that happens, I'll tell you, and nothing gets added to the scope or the price unless you agree to it in writing first."],
  ["What if I already have some of this set up?", "Then I won't build it again. If something is already working, it comes out of the scope and the price drops to match."],
  ["Can I choose when the build happens?", "Yes. We'll pick dates that work around your schedule and your team, like before someone returns from leave or ahead of a busy season."],
  ["How much of my time does it take?", "Usually about two hours over the whole build: a short kickoff, then a session to review drafts and test everything together."],
  ["Do I need to buy new software?", "Most builds use the tools you already have. If a build needs something new, like a paid AI plan, your outline names it and the cost before you agree to anything. You pay the provider directly, and the choice is yours."],
  ["Do you need access to my client information?", "Wherever possible, I work from a test client and temporary access, and I sign a confidentiality agreement before we start. Some builds, like an AI assistant connected to your inbox, can't be tested without real information. When that's the case, your outline says so, we agree on exactly what gets connected and what stays out, and nothing is connected without your sign-off."],
  ["Will my team know how to use it?", "Yes. Handoff includes a walkthrough for you and your team, recorded for anyone who can't be there, plus a written guide so everyone follows the same steps."],
  ["Does anything go live without my approval?", "No. You review and approve everything first."],
  ["What happens after the build?", "You own all of it. You get 14 days of email support, and if anything doesn't work as described, I fix it at no cost."],
];

const css = `
  .faq-page-item { border-bottom: 1px solid rgba(107,79,58,0.15); padding: 18px 0; }
  .faq-page-item summary {
    cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 16px;
    font-size: 16px; font-weight: 600; color: ${DARK_GREEN};
  }
  .faq-page-item summary::-webkit-details-marker { display: none; }
  .faq-page-item summary::after { content: '+'; color: ${MOCHA}; font-size: 20px; line-height: 1; }
  .faq-page-item[open] summary::after { content: '\\2212'; }
  .faq-page-item p { font-size: 15px; line-height: 1.65; color: ${TEXT_MID}; margin: 12px 0 0; }
`;

export function FaqPage() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px 96px", fontFamily: "'Inter', sans-serif" }}>
      <style>{css}</style>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: DARK_GREEN, margin: "0 0 12px" }}>
        Frequently asked questions
      </h1>
      <p style={{ fontSize: 15, lineHeight: 1.65, color: TEXT_MID, margin: "0 0 24px" }}>
        How working together goes and what to expect.
      </p>
      {FAQS.map(([q, a]) => (
        <details key={q} className="faq-page-item">
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 40 }}>
        <a href="/book" style={{ background: LIME_CTA, color: DARK_GREEN, fontSize: 14, fontWeight: 600, padding: "14px 26px", borderRadius: 40, textDecoration: "none" }}>Book a Discovery Call &rarr;</a>
        <a href="/self-assessment" style={{ color: MOCHA, fontSize: 14, fontWeight: 600, padding: "14px 4px", textDecoration: "underline" }}>Take the free self-assessment</a>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }) }} />
    </main>
  );
}
