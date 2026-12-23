import { useState } from "react";
import { stack } from "../data/content.js";

export default function Stack() {
  const [active, setActive] = useState(null);
  return (
      <section className="light sec">
        <div className="wrap">
          <p className="eyebrow" data-r="up">My MERN path</p>
          <h2 data-r="flip">The stack, in one cube</h2>
          <p className="sub" data-r="up" style={{ "--d": "120ms" }}>Pick a layer to turn the cube.</p>
          <div className="scene" aria-hidden="true" data-r="zoom">
            <div className={active === null ? "cube auto" : "cube"}
              style={active === null ? undefined : { transform: `rotateX(-18deg) rotateY(${-90 * active}deg)` }}>
              {stack.map((x, i) => (
                <div className="face" key={x.name} style={{ transform: `rotateY(${90 * i}deg) translateZ(70px)` }}>{x.name}</div>
              ))}
            </div>
          </div>
          <div className="layers" data-r="up">
            {stack.map((s, i) => (
              <button key={s.name} aria-pressed={active === i} onClick={() => setActive(i)}>
                <strong>{s.name}</strong><small>{s.role}</small>
              </button>
            ))}
          </div>
          <p className="detail" aria-live="polite">{active === null ? "" : stack[active].text}</p>
        </div>
      </section>
  );
}
