import { site, me, skillsList } from "../data/content.js";

export default function About() {
  return (
      <section className="dark sec" id="about">
        <div className="wrap about">
          <img src={`${site}/images/arisha.jpg`} alt={me.name} data-r="left" />
          <div>
            <p className="eyebrow" data-r="up">About me</p>
            <h2 data-r="flip">Clean design, efficient code</h2>
            <p>I enjoy building responsive, user-friendly and SEO-friendly websites and applications, with a focus on performance and usability.</p>
            <a className="btn" href={me.resume}>Resume</a>
          </div>
        </div>
        <div className="marq" data-r="up" aria-label={`Skills: ${skillsList.join(", ")}`}>
          <div className="lane" aria-hidden="true">
            {[0, 1].map((n) => (
              <div className="set" key={n}>
                {skillsList.map((x) => <span key={x}>{x}</span>)}
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
