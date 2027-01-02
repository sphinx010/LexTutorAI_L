import { faqItems } from "./content";

export default function Questions() {
  return (
    <section className="lx-corpus-band lx-questions" aria-labelledby="lx-questions-title">
      <div className="lx-cols" aria-hidden="true" />
      <div className="lx-wrap lx-split">
        <div className="lx-split-side">
          <h1 id="lx-questions-title" className="lx-h2">
            Questions
          </h1>
          <p className="lx-questions-sub">Direct answers on legal grounding, tutoring, drafting, pricing, and installation.</p>
        </div>
        <div className="lx-split-main lx-faq-list">
          {faqItems.map((item) => (
            <details key={item.q} open={item.defaultOpen}>
              <summary>
                {item.q}
                <i aria-hidden="true">+</i>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
