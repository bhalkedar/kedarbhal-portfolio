
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Business.css";

gsap.registerPlugin(ScrollTrigger);

const focusAreas = [
  "Software Development",
  "AI-Powered Automation",
  "Digital Transformation",
  "Custom Technology Solutions",
  "Business Process Optimization",
  "Scalable Digital Products",
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description: "Identify business requirements, challenges and objectives.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Design suitable technical solutions and development strategies.",
  },
  {
    number: "03",
    title: "Build",
    description: "Develop software and automation solutions around real requirements.",
  },
  {
    number: "04",
    title: "Implement",
    description: "Integrate and deploy solutions into business workflows.",
  },
  {
    number: "05",
    title: "Improve",
    description: "Refine solutions for long-term growth and scalability.",
  },
];

function Business() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".business-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".business-section",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".business-heading", {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".business-heading",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".business-main-card", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".business-main-card",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".business-focus-item", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".business-focus-list",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".business-approach-item", {
        y: 25,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".business-approach-list",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".business-footer", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".business-footer",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="business-section"
      id="business"
      ref={sectionRef}
    >
      <div className="business-container">

        {/* Header */}

        <div className="business-header">
          <div className="business-eyebrow">
            <span>06 / ENTREPRENEURSHIP</span>
            <span>BUILDING SOMETHING OF MY OWN</span>
          </div>

          <div className="business-intro">
            <h2 className="business-heading">
              Beyond building
              <br />
              <span>projects.</span>
            </h2>

            <p>
              I believe technology should solve real problems.
              That belief led me to start building something of
              my own — a business focused on software and
              intelligent automation.
            </p>
          </div>
        </div>

        {/* Main Business Card */}

        <div className="business-main-card">
          <div className="business-card-top">
            <span>MY BUSINESS / 001</span>
            <span className="business-status">
              <i />
              CURRENTLY BUILDING
            </span>
          </div>

          <div className="business-card-content">
            <div className="business-brand">
              <span className="business-brand-mark">S.</span>

              <div>
                <span className="business-brand-label">
                  SOFTWARE · AUTOMATION · INNOVATION
                </span>

                <h3>Syncros Solutions<span>.</span></h3>

                <p>Software Development & AI Automation Company</p>
              </div>
            </div>

            <div className="business-description">
              <p>
                Turning business challenges into practical
                digital solutions through software development,
                modern technologies and intelligent automation.
              </p>

              <a
                href="https://syncros-solutions.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="business-website-link"
              >
                Explore the business website
                <span>↗</span>
              </a>
            </div>
          </div>

          <div className="business-card-bottom">
            <span>FOUNDER & BUSINESS OWNER</span>
            <span>GUJARAT, INDIA</span>
          </div>
        </div>

        {/* Business Information */}

        <div className="business-details">

          <div className="business-focus">
            <div className="business-subheading">
              <span>01</span>
              <h3>What we focus on</h3>
            </div>

            <p className="business-small-description">
              Creating technology-driven solutions that help
              businesses work smarter and grow.
            </p>

            <div className="business-focus-list">
              {focusAreas.map((item, index) => (
                <div
                  className="business-focus-item"
                  key={item}
                >
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                  <span>↗</span>
                </div>
              ))}
            </div>
          </div>

          <div className="business-approach">
            <div className="business-subheading">
              <span>02</span>
              <h3>How we work</h3>
            </div>

            <p className="business-small-description">
              A practical approach to turning ideas into
              meaningful digital solutions.
            </p>

            <div className="business-approach-list">
              {approach.map((item) => (
                <div
                  className="business-approach-item"
                  key={item.number}
                >
                  <span>{item.number}</span>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Founder Note */}

        <div className="business-founder-note">
          <span>THE FOUNDER'S PERSPECTIVE</span>

          <p>
            As the founder, I drive the business vision,
            define service offerings, plan technology,
            develop solutions and work towards building
            a professional digital presence.
          </p>
        </div>

        {/* Footer */}

        <div className="business-footer">
          <span>BUILT WITH PURPOSE</span>
          <p>
            Syncros Solutions — Building Smarter Digital
            Solutions Through Software & AI Automation.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Business;
