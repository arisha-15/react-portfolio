import { steps } from "../data/content.js";

export default function Process() {
  return (
    <section className="proc">
      <div className="center">
        <p className="eyebrow">How I work</p>
        <h2>My process, <em>simplified</em></h2>
        <p>Four steps from first idea to a live site.</p>
      </div>
      <ol className="stairs">
        {steps.map(([title, text, icon], i) => (
          <li key={title} style={{ "--i": i }}>
            <div className="pin">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
            </div>
            <div className="block">Step {String(i + 1).padStart(2, "0")}</div>
            <h4>{title}</h4>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
