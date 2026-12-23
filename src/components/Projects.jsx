
import { useEffect, useRef } from "react";
import { site, projects } from "../data/content.js";

export default function Projects() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !viewport || !track) return;

    const desktopQuery = window.matchMedia(
      "(min-width: 801px) and (prefers-reduced-motion: no-preference)"
    );

    let distance = 0;
    let frame = 0;

    const updatePosition = () => {
      frame = 0;

      if (!desktopQuery.matches) {
        track.style.transform = "";
        return;
      }

      const progress = Math.min(
        Math.max(-section.getBoundingClientRect().top, 0),
        distance
      );

      track.style.transform = `translate3d(${-progress}px, 0, 0)`;
    };

    const requestPositionUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updatePosition);
      }
    };

    const measure = () => {
      const desktop = desktopQuery.matches;
      section.classList.toggle("project-scroll-desktop", desktop);

      distance = desktop
        ? Math.max(track.scrollWidth - viewport.clientWidth, 0)
        : 0;

      section.style.height = desktop
        ? `${window.innerHeight + distance}px`
        : "";

      requestPositionUpdate();
    };

    const resizeObserver = new ResizeObserver(measure);

    resizeObserver.observe(viewport);
    resizeObserver.observe(track);

    track.querySelectorAll("img").forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", measure, { once: true });
        img.addEventListener("error", measure, { once: true });
      }
    });

    window.addEventListener("resize", measure);
    window.addEventListener("scroll", requestPositionUpdate, {
      passive: true,
    });

    desktopQuery.addEventListener("change", measure);

    measure();

    return () => {
      resizeObserver.disconnect();

      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", requestPositionUpdate);

      desktopQuery.removeEventListener("change", measure);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <section
      id="portfolio"
      className="project-scroll-section"
      ref={sectionRef}
      aria-label="Portfolio projects"
    >
      <div className="project-scroll-sticky">
        <header className="project-heading">
          <p className="eyebrow">MY CREATIVE JOURNEY</p>

          <h2>
            <em>projects</em>
          </h2>

          <p>Some of my recent work</p>
        </header>

        <div className="project-viewport" ref={viewportRef}>
          <div className="project-track" ref={trackRef}>
            {projects.map((project, index) => (
              <article
                className={`project-card project-card-${index % 8}`}
                key={project.title}
              >
                <a
                  className="project-image-link"
                  href={project.link || "#portfolio"}
                  target={project.link ? "_blank" : undefined}
                  rel={project.link ? "noreferrer" : undefined}
                  aria-label={`View ${project.title}`}
                  tabIndex={-1}
                >
                  <img
                    src={
                      project.image?.startsWith("/")
                        ? project.image
                        : `${site}/images/${project.image}`
                    }
                    alt={`${project.title} website preview`}
                    loading={index < 4 ? "eager" : "lazy"}
                    draggable="false"
                  />
                </a>

                <div className="project-card-info">
                  <span className="project-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="project-card-tags">
                    {project.tags}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="project-card-description">
                    {project.text}
                  </p>

                  {project.link && (
                    <a
                      className="project-card-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View project <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="project-bottom-caption">
          <p>
            Different projects. <em>Different skills.</em>
          </p>

          <span>Keep scrolling to explore</span>

          <div className="project-scroll-line" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
