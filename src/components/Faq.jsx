import { faq } from "../data/content.js";

export default function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="bubble" aria-hidden="true"><span>?</span></div>
      <div>
        <h2>Frequently asked <em>questions</em></h2>
        {faq.map(([q, a], i) => (
          <details key={q} name="faq" open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
