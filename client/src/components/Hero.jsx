
import "./Hero.css";
import Reveal from "./Reveal";

function Hero() {
  const interests = [
    "Data & Analytics",
    "Artificial Intelligence",
    "Software Engineering",
  ];

  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <Reveal className="hero-main" direction="up">

          <div className="hero-meta">
            <span>INTRODUCTION / 001</span>
            <span>GUJARAT, INDIA</span>
          </div>

          <div className="hero-heading-wrap">
            <p className="hero-eyebrow">
              HELLO, I'M KEDAR BHAL.
            </p>

            <h1 className="hero-heading">
              I build things
              <br />
              that turn ideas
              <br />
              <span>into reality.</span>
            </h1>
          </div>

          <div className="hero-description-wrap">
            <p className="hero-description">
              A Computer Engineering student exploring the
              intersection of data, software and artificial
              intelligence. Interested in building practical
              solutions that make a difference.
            </p>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-btn">
              Explore my work <span>↗</span>
            </a>

            <a href="#contact" className="hero-text-link">
              Get in touch <span>↗</span>
            </a>
          </div>

        </Reveal>

        <Reveal className="hero-side" direction="right" delay={0.15}>

          <div className="side-top">
            <span>PERSONAL INDEX</span>
            <span>01 — 03</span>
          </div>

          <div className="side-intro">
            <span className="side-label">A LITTLE ABOUT ME</span>
            <h2>
              Curious by nature.
              <br />
              Building by choice.
            </h2>
            <p>
              I enjoy experimenting with technology,
              learning through projects and solving
              real-world problems with code.
            </p>
          </div>

          <div className="side-interests">
            <span className="side-label">AREAS OF INTEREST</span>

            {interests.map((interest, index) => (
              <div className="interest-item" key={interest}>
                <span>0{index + 1}</span>
                <p>{interest}</p>
                <span className="interest-arrow">↗</span>
              </div>
            ))}
          </div>

          <div className="side-footer">
            <span>THINK / BUILD / LEARN</span>
            <span>© K.B. 2026</span>
          </div>

        </Reveal>

      </div>

      <div className="hero-bottom">
        <span>PORTFOLIO — 2026</span>

        <a href="#about">
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </div>

    </section>
  );
}

export default Hero;
