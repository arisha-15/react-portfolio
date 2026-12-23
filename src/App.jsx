
import { useEffect, useState } from "react";
import Puzzle from "./components/Puzzle.jsx";
import Contact from "./components/Contact.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";
import Projects from "./components/Projects.jsx";
import Process from "./components/Process.jsx";
import { me, skillsList, education, skills } from "./data/content.js";
import "./theme.css";

const services = [
  ["</>", "Web Development"],
  ["✎", "UI Design"],
  ["⇄", "API Integration"],
  ["⌕", "SEO"],
];

const links = [
  "Home", "About", "Services", "Portfolio",
  "Education", "FAQ", "Contact",
];

const Title = ({ a, b }) => (
  <h2>{a} <em>{b}</em></h2>
);

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [scrollProgress, setScrollProgress] = useState(0);

  // Theme state
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "light"
  );

  // Apply selected theme
  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Toggle theme
  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  useEffect(() => {
    const sections = document.querySelectorAll("main section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;

        setScrollProgress(
          scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
        );

        const sections = links
          .map((link) => document.getElementById(link.toLowerCase()))
          .filter(Boolean);

        let current = "Home";

        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= 160) {
            current =
              section.id.charAt(0).toUpperCase() +
              section.id.slice(1);
          }
        });

        setActiveNav(current);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(
      "main section, .services article, .timeline li, .trow"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      <div className="banner" id="home">
        <nav>
          <strong>Arisha shahid</strong>

          <div>
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={activeNav === link ? "nav-active" : ""}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              title="Toggle theme"
            >
              {theme === "light" ? "☾ Dark" : "☀ Light"}
            </button>

            <a className="btn" href="#contact">
              Hire Me →
            </a>
          </div>
        </nav>

        <header className="hero wrap">
          <div>
            <p className="hello">Hello, I’m</p>
            <h1>Arisha <em>Shahid</em></h1>
            <h3>Web Developer &amp; Designer</h3>

            <p>
              I create modern, responsive and user-friendly
              websites that help businesses grow.
            </p>

            <a className="btn" href="#portfolio">View My Work →</a>
            <a className="btn line" href="#contact">Contact Me</a>
          </div>

          <div className="art">
            <Puzzle />
          </div>
        </header>
      </div>

      <main className="wrap">
        <div className="mid">
          <section id="services">
            <Title a="My" b="Services" />

            <div className="services">
              {services.map(([icon, name]) => (
                <article key={name}>
                  <i>{icon}</i>
                  <h4>{name}</h4>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section id="about">
          <p className="eyebrow">Introduction</p>
          <Title a="About" b="Me" />

          <div className="about">
            <div>
              <p>
                I am a passionate Full Stack Developer with hands-on
                experience in HTML, CSS, JavaScript, Bootstrap,
                ASP.NET and SQL Server. I’m improving my skills
                through professional training at Aptech in web
                development, databases, API integration and
                software development.
              </p>

              <p>
                I also work with Elfo Innovations on websites and
                software applications. I enjoy building responsive,
                user-friendly and SEO-friendly websites with clean
                design and good performance.
              </p>

              <a className="btn" href={me.resume}>Resume</a>
            </div>
          </div>

          <div className="marq" aria-label={skillsList.join(", ")}>
            <div className="lane" aria-hidden="true">
              {[...skillsList, ...skillsList].map((item, index) => (
                <span key={index}>{item}</span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Projects />

      <main className="wrap">
        <section>
          <h2 className="bring">
            What I bring to <em>the table</em>.
          </h2>

          <div className="table">
            {skills.map((item, index) => (
              <div className="trow" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <small>
                  {item.level != null ? `${item.level}%` : ""}
                </small>
              </div>
            ))}
          </div>
        </section>

        <Process />

        <section id="education">
          <div className="center">
            <p className="eyebrow">Education</p>
            <Title a="My Academic" b="Journey" />
          </div>

          <ol className="timeline">
            {[...education].reverse().map((item, index) => (
              <li key={item.place}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <article>
                  <h4>{item.place}</h4>
                  <em>{item.when}</em>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <Faq />
      </main>

      <Contact />
      <Footer />
    </>
  );
}
