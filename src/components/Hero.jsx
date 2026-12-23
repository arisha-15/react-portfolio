import { me, projects } from "../data/content.js";
import Puzzle from "./Puzzle.jsx";

export default function Hero() {
  return (
        <header className="wrap hero">
          <Puzzle />
          <p className="eyebrow">From learning to launching</p>
          <h1>Hi, I’m Arisha. </h1>
          <p className="sub">Full stack developer, frontend developer and UI designer from {me.city}, now focusing on the MERN stack. I also work with Elfo Innovations.</p>
          <a className="btn" href="#contact">Get in touch</a>
          <a className="btn alt" href="#work">View projects</a>
          <p className="proof">{projects.length} projects built so far</p>
        </header>
  );
}
