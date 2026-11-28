
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./Loader.css";

function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.();
        },
      });

      tl.fromTo(
        ".loader-logo",
        { scale: 0.5, opacity: 0, rotate: -20 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.7,
          ease: "back.out(1.7)",
        }
      )
        .fromTo(
          ".loader-letter",
          { y: 50, opacity: 0, rotateX: -80 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .fromTo(
          ".loader-caption",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.2"
        )
        .fromTo(
          ".loader-progress-track",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.4, ease: "power2.out" },
          "-=0.1"
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.8,
            ease: "power2.inOut",
            onUpdate: () => {
              setProgress(Math.round(counter.value));
            },
          },
          "-=0.1"
        )
        .to(
          ".loader-screen",
          {
            yPercent: -100,
            duration: 1,
            ease: "power4.inOut",
          },
          "+=0.25"
        );
    }, loaderRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div className="loader-screen" ref={loaderRef}>
      <div className="loader-content">

        <div className="loader-logo">K.</div>

        <div className="loader-name">
          {"KEDAR BHAL".split("").map((letter, index) => (
            <span className="loader-letter" key={index}>
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </div>

        <p className="loader-caption">
          DATA ANALYST <span>·</span> DEVELOPER <span>·</span> CREATOR
        </p>

        <div className="loader-bottom">
          <div className="loader-progress-wrapper">
            <div className="loader-progress-track">
              <div
                className="loader-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="loader-progress-info">
              <span>INITIALIZING EXPERIENCE</span>
              <span className="loader-percentage">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
          </div>
        </div>

      </div>

      <div className="loader-corner loader-corner-left">
        PORTFOLIO / 2026
      </div>

      <div className="loader-corner loader-corner-right">
        GUJARAT, INDIA
      </div>
    </div>
  );
}

export default Loader;
