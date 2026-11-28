
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

function Footer() {
  const footerRef = useRef(null);
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".footer-cta",
            start: "top 80%",
            once: true,
          },
        });

        // Main closing headline
        timeline.from(".footer-cta-label", {
          y: 25,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        });

        timeline.from(
          ".footer-cta-title span",
          {
            yPercent: 110,
            opacity: 0,
            rotate: 3,
            duration: 1,
            stagger: 0.16,
            ease: "power4.out",
          },
          "-=0.3"
        );

        // Contact button
        timeline.from(
          ".footer-cta-button",
          {
            y: 30,
            scale: 0.9,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.5)",
          },
          "-=0.4"
        );

        // Footer content
        gsap.from(".footer-brand", {
          x: -35,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-main",
            start: "top 85%",
            once: true,
          },
        });

        gsap.from(
          [".footer-navigation", ".footer-connect"],
          {
            y: 35,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".footer-main",
              start: "top 85%",
              once: true,
            },
          }
        );

        // Bottom bar
        gsap.from(".footer-bottom", {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-bottom",
            start: "top 95%",
            once: true,
          },
        });

        // Continuous background glow movement
        gsap.to(".footer-glow", {
          x: 70,
          y: 35,
          scale: 1.2,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Floating decorative particles
        gsap.to(".footer-particle", {
          y: -22,
          duration: 2.5,
          stagger: 0.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      return () => mm.revert();
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer-section" ref={footerRef}>
      <div className="footer-glow" />

      <span className="footer-particle particle-one" />
      <span className="footer-particle particle-two" />
      <span className="footer-particle particle-three" />
      <span className="footer-particle particle-four" />

      <div className="footer-container">

        {/* Big closing CTA */}
        <div className="footer-cta">
          <div className="footer-cta-label">
            <span className="footer-cta-line" />
            <span>HAVE AN IDEA? LET'S MAKE IT HAPPEN.</span>
          </div>

          <h2 className="footer-cta-title">
            <span>LET'S BUILD</span>
            <span className="footer-cta-accent">
              SOMETHING
            </span>
            <span>TOGETHER.</span>
          </h2>

          <a
            href="mailto:bhalkedar007@gmail.com"
            className="footer-cta-button"
          >
            <span>START A CONVERSATION</span>
            <span className="footer-cta-arrow">↗</span>
          </a>

          <div className="footer-cta-decoration">
            <span>AVAILABLE FOR NEW OPPORTUNITIES</span>
            <span>GUJARAT, INDIA · {currentYear}</span>
          </div>
        </div>

        {/* Main footer */}
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span>K.</span>
              <div>
                <strong>KEDAR BHAL</strong>
                <small>PORTFOLIO</small>
              </div>
            </a>

            <p>
              Building ideas into reality through technology,
              creativity and continuous learning.
            </p>
          </div>

          <div className="footer-navigation">
            <span className="footer-label">EXPLORE</span>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-connect">
            <span className="footer-label">CONNECT</span>

            <a
              href="https://github.com/bhalkedar"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/kedar-b-092745305"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:bhalkedar007@gmail.com">
              Email ↗
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>© {currentYear} Kedar Bhal. All rights reserved.</p>

          <p>DESIGNED & BUILT WITH INTENTION.</p>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            BACK TO TOP <span>↑</span>
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
