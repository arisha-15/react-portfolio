import { skills } from "../data/content.js";

export default function Skills() {
  return (
      <section className="dark sec" id="skills">
        <div className="wrap">
          <h2 data-r="flip">What I bring to <em>the table</em>.</h2>
          <div className="table">
            {skills.map((s, i) => (
              <div className="trow" key={s.title} data-r="up" style={{ "--d": `${i * 80}ms` }}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="lv">{s.level != null ? `${s.level}%` : ""}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
