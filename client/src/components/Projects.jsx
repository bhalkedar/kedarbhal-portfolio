
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    category: "DATA SCIENCE / MACHINE LEARNING",
    title: "Laya",
    subtitle: "Stock Market Prediction Experiments",
    description:
      "An experimental machine learning project exploring stock market trends and predictive modelling using historical data.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Random Forest"],
    status: "EXPERIMENTAL PROJECT",
    accent: "laya",
  },
  {
    number: "02",
    category: "DATA ANALYTICS / AUTOMATION",
    title: "Retail Customer Intelligence",
    subtitle: "Customer Filtering & Marketing Automation",
    description:
      "A Python-based system that processes retail customer CSV data and identifies relevant clothing customers using size, gender and category preferences.",
    technologies: ["Python", "Pandas", "CSV Processing", "Data Analysis"],
    status: "DEVELOPMENT",
    accent: "retail",
  },
  {
    number: "03",
    category: "MOBILE APP / RETAIL TECH",
    title: "Smart Clothing",
    subtitle: "Retail Marketing Application",
    description:
      "A mobile application designed to help clothing retailers manage customer data, match clothing preferences and streamline marketing workflows.",
    technologies: ["Flutter", "Dart", "Firebase", "Python"],
    status: "IN PROGRESS",
    accent: "clothing",
  },
  {
    number: "04",
    category: "WEB DEVELOPMENT / BUSINESS",
    title: "Natural Products",
    subtitle: "B2B Business Website",
    description:
      "A planned digital platform for a natural products business, focused on presenting products and creating a professional B2B web experience.",
    technologies: ["Web Development", "React", "Next.js", "CMS"],
    status: "PLANNING",
    accent: "natural",
  },
];

function Projects() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".projects-section",
          start: "top 80%",
        },
      });

      gsap.from(".projects-heading", {
        y: 35,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-heading",
          start: "top 85%",
        },
      });

      gsap.utils.toArray(".project-card").forEach((card) => {
        gsap.from(card, {
          y: 45,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-container">
        <div className="projects-header">
          <div className="projects-eyebrow">
            <span>03 / SELECTED WORK</span>
            <span>IDEAS INTO EXECUTION</span>
          </div>

          <div className="projects-intro">
            <h2 className="projects-heading">
              Things I've
              <br />
              <span>been building.</span>
            </h2>

            <p>
              A selection of projects where I explore technology,
              experiment with ideas and build practical solutions.
            </p>
          </div>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article
              className={`project-card project-${project.accent}`}
              key={project.number}
            >
              <div className="project-topline">
                <span>{project.number} / PROJECT</span>
                <span>{project.category}</span>
              </div>

              <div className="project-content">
                <div className="project-main">
                  <p className="project-status">{project.status}</p>

                  <h3>{project.title}</h3>

                  <h4>{project.subtitle}</h4>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-technologies">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-visual">
                  <div className="project-visual-inner">
                    <span className="project-visual-number">
                      {project.number}
                    </span>
                    <span className="project-visual-name">
                      {project.title}
                    </span>
                    <span className="project-visual-label">
                      {project.category}
                    </span>
                    <div className="project-visual-line" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <span>MORE TO COME</span>
          <p>Every project is another opportunity to learn and build.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
