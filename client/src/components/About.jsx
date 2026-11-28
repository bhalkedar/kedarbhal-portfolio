
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./About.css";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);

  // GSAP scroll animations
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
        noPreference: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { reduceMotion } = context.conditions;

        if (reduceMotion) return;

        const ctx = gsap.context(() => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          });

          timeline
            .from(".about-eyebrow", {
              opacity: 0,
              y: 20,
              duration: 0.6,
            })
            .from(
              ".about-title-line",
              {
                opacity: 0,
                y: 65,
                rotateX: -25,
                duration: 0.9,
                stagger: 0.16,
                ease: "power3.out",
              },
              "-=0.25"
            )
            .from(
              ".about-description",
              {
                opacity: 0,
                y: 35,
                duration: 0.8,
                ease: "power2.out",
              },
              "-=0.35"
            )
            .from(
              ".about-detail",
              {
                opacity: 0,
                y: 35,
                duration: 0.7,
                stagger: 0.15,
                ease: "power3.out",
              },
              "-=0.3"
            )
            .from(
              ".about-index",
              {
                opacity: 0,
                x: 35,
                duration: 0.8,
              },
              "-=0.7"
            );

          gsap.fromTo(
            ".about-line",
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 1.2,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: section,
                start: "top 70%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }, section);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  // Custom cursor and Shery.js magnetic effects
  useEffect(() => {
    
    const section = sectionRef.current;
    if (!section) return;

    const cursor = section.querySelector(".about-custom-cursor");
    const cursorText = cursor?.querySelector("span");

    if (!cursor || !cursorText) return;

    const isDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!isDesktop) return;

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      scale: 0.5,
    });

    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.35,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const handleMove = (event) => {
      const rect = section.getBoundingClientRect();

      moveX(event.clientX - rect.left);
      moveY(event.clientY - rect.top);
    };

    const handleEnter = () => {
      cursor.classList.add("is-visible");
    };

    const handleLeave = () => {
      cursor.classList.remove("is-visible", "is-hovering");
      cursorText.textContent = "EXPLORE";
    };

    const handleTargetEnter = (event) => {
      const target = event.target.closest(".about-cursor-target");

      if (!target || !section.contains(target)) return;

      cursor.classList.add("is-hovering");
      cursorText.textContent = target.dataset.cursor || "VIEW";
    };

    const handleTargetLeave = (event) => {
      const target = event.target.closest(".about-cursor-target");

      if (!target || !section.contains(target)) return;

      if (
        event.relatedTarget &&
        target.contains(event.relatedTarget)
      ) {
        return;
      }

      const nextTarget = event.relatedTarget?.closest(
        ".about-cursor-target"
      );

      if (nextTarget && section.contains(nextTarget)) {
        cursorText.textContent = nextTarget.dataset.cursor || "VIEW";
        return;
      }

      cursor.classList.remove("is-hovering");
      cursorText.textContent = "EXPLORE";
    };

    section.addEventListener("pointermove", handleMove);
    section.addEventListener("pointerenter", handleEnter);
    section.addEventListener("pointerleave", handleLeave);
    section.addEventListener("pointerover", handleTargetEnter);
    section.addEventListener("pointerout", handleTargetLeave);

    // GSAP magnetic interaction
const targets = section.querySelectorAll(".about-cursor-target");

const magneticHandlers = [];

targets.forEach((target) => {
  const handleMagneticMove = (event) => {
    const rect = target.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    gsap.to(target, {
      x: x * 0.15,
      y: y * 0.15,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleMagneticLeave = () => {
    gsap.to(target, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.4)",
    });
  };

  target.addEventListener("pointermove", handleMagneticMove);
  target.addEventListener("pointerleave", handleMagneticLeave);

  magneticHandlers.push(() => {
    target.removeEventListener("pointermove", handleMagneticMove);
    target.removeEventListener("pointerleave", handleMagneticLeave);
    gsap.killTweensOf(target);
  });
});

    return () => {
      section.removeEventListener("pointermove", handleMove);
      section.removeEventListener("pointerenter", handleEnter);
      section.removeEventListener("pointerleave", handleLeave);
      section.removeEventListener("pointerover", handleTargetEnter);
      section.removeEventListener("pointerout", handleTargetLeave);

      gsap.killTweensOf(cursor);
    };
  }, []);

  return (
    <section
      className="about-section"
      id="about"
      ref={sectionRef}
    >
      {/* Custom Cursor */}
      <div className="about-custom-cursor">
        <span>EXPLORE</span>
      </div>

      <div className="about-container">

        {/* Section Header */}
        <div className="about-top">
          <p className="about-eyebrow">
            GET TO KNOW ME
          </p>

          <span className="about-section-number">
            01 / ABOUT
          </span>
        </div>

        <div className="about-layout">

          {/* Main Content */}
          <div className="about-main">

            <div className="about-heading">
              <h2>
                <span className="about-title-line">
                  A little about
                </span>

                <span className="about-title-line about-title-accent">
                  who I am<span>.</span>
                </span>
              </h2>
            </div>

            <div className="about-copy">

              <p className="about-description">
                I'm a Computer Engineering student with a curiosity
                for technology and a passion for building things
                that solve real problems.

                <br /><br />

                My interests sit at the intersection of data,
                software, and artificial intelligence. I enjoy
                exploring ideas, experimenting with new technologies,
                and turning what I learn into practical projects.
              </p>

              {/* Personal Details */}
              <div className="about-details">

                <div
                  className="about-detail about-cursor-target"
                  data-cursor="DETAILS"
                >
                  <span className="about-detail-label">
                    CURRENTLY
                  </span>

                  <h3>Computer Engineering Student</h3>

                  <p>
                    LDRP Institute of Technology & Research
                  </p>
                </div>

                <div
                  className="about-detail about-cursor-target"
                  data-cursor="LOCATION"
                >
                  <span className="about-detail-label">
                    BASED IN
                  </span>

                  <h3>Gujarat, India</h3>

                  <p>
                    Open to learning and collaborating globally
                  </p>
                </div>

                <div
                  className="about-detail about-cursor-target"
                  data-cursor="FOCUS"
                >
                  <span className="about-detail-label">
                    FOCUSING ON
                  </span>

                  <h3>Data · AI · Development</h3>

                  <p>
                    Building skills through practical projects
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Personal Note */}
          <aside className="about-index">

            <div className="about-line"></div>

            <span className="about-index-label">
              A PERSONAL NOTE
            </span>

            <div
              className="about-index-content about-cursor-target"
              data-cursor="READ"
            >
              <span className="about-quote-mark">“</span>

              <p>
                I believe the best way to understand technology
                is to build with it.
              </p>
            </div>

            {/* Footer Tags */}
            <div className="about-index-footer">

              <span
                className="about-cursor-target"
                data-cursor="LEARN"
              >
                LEARN
              </span>

              <span
                className="about-cursor-target"
                data-cursor="BUILD"
              >
                BUILD
              </span>

              <span
                className="about-cursor-target"
                data-cursor="GROW"
              >
                GROW
              </span>

            </div>

          </aside>

        </div>
      </div>
    </section>
  );
}

export default About;
