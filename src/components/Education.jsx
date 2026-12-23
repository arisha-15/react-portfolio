import { education } from "../data/content.js";
import { tilt, untilt } from "../utils.js";

export default function Education() {
  return (
      <section className="light sec" id="education">
        <div className="wrap">
          <p className="eyebrow" data-r="up">Education</p>
          <h2 data-r="flip">My academic journey</h2>
          <p className="sub" data-r="up" style={{ "--d": "120ms" }}>Where I’m learning and what I’ve achieved so far.</p>
          {education.map((e, i) => (
            <article className="row" key={e.place} data-r="left" style={{ "--d": `${i * 100}ms` }} onPointerMove={tilt} onPointerLeave={untilt}>
              <div><h3>{e.place}</h3><p className="when">{e.when}</p></div>
              <p>{e.text}</p>
            </article>
          ))}
        </div>
      </section>
  );
}
