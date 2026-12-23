import { me } from "../data/content.js";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar({ dark, onToggle }) {
  return (
        <nav>
          <strong>{me.name}</strong>
          <div>
            <a href="#work">Work</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#faq">FAQ</a>
            <a className="btn" href="#contact">Contact</a>
            <ThemeToggle dark={dark} onToggle={onToggle} />
          </div>
        </nav>
  );
}
