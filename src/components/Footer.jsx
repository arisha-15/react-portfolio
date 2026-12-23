import { me } from "../data/content.js";

const nav = [["About", "about"], ["Services", "services"], ["Work", "portfolio"], ["Education", "education"], ["Contact", "contact"]];
const expertise = ["Front-End Development", "ASP.NET & SQL Server", "MERN Stack (learning)", "UI Design & SEO"];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <h3>{me.name}<em>.</em></h3>
          <p>Full stack developer, frontend developer and UI designer, based in Karachi and open to projects and internships.</p>
          <div className="social">
            {me.linkedin && <a href={me.linkedin} aria-label="LinkedIn">in</a>}
            {me.instagram && (
              <a href={me.instagram} aria-label="Instagram">
                <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /></svg>
              </a>
            )}
            <a href={`mailto:${me.email}`} aria-label="Email">
              <svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 7l9 6 9-6" /></svg>
            </a>
          </div>
        </div>
        <div>
          <h4>Navigate</h4>
          {nav.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
        <div>
          <h4>Expertise</h4>
          {expertise.map((x) => <a key={x} href="#services">{x}</a>)}
        </div>
        <div className="mono">
          <h4>Get in touch</h4>
          <a href={`mailto:${me.email}`}>{me.email}</a>
          {me.linkedin && <a href={me.linkedin}>LinkedIn ↗</a>}
          {me.instagram && <a href={me.instagram}>Instagram ↗</a>}
          <span>{me.city}</span>
        </div>
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} {me.name}. All rights reserved.</p>
    </footer>
  );
}
