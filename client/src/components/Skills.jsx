import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Skills.css";

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    description: "Languages I use to build applications and solve problems.",
    skills: ["Python", "Java", "JavaScript", "SQL", "PHP", "Dart"],
  },
  {
    number: "02",
    title: "Development",
    description: "Tools and technologies for building modern applications.",
    skills: [
      "React",
      "HTML5",
      "CSS3",
      "FastAPI",
      "REST APIs",
      "Flutter",
      "Firebase",
      "MySQL",
    ],
  },
  {
    number: "03",
    title: "Data & Analytics",
    description: "Working with data to discover patterns and useful insights.",
    skills: [
      "Pandas",
      "NumPy",
      "Data Cleaning",
      "EDA",
      "Data Visualization",
      "Feature Engineering",
      "SQL",
    ],
  },
  {
    number: "04",
    title: "AI & Machine Learning",
    description: "Exploring predictive models and intelligent systems.",
    skills: [
      "Scikit-learn",
      "Random Forest",
      "Logistic Regression",
      "LSTM",
      "Time Series",
      "Generative AI",
      "AI Agents",
      "Automation",
    ],
  },
  {
    number: "05",
    title: "Tools & Platforms",
    description: "My everyday development and productivity environment.",
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "Ubuntu",
      "VS Code",
      "Jupyter",
      "Google Colab",
      "WordPress",
    ],
  },
];

function Skills() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Section eyebrow reveal
      gsap.from(".skills-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-section",
          start: "top 80%",
          once: true,
        },
      });

      // Main heading reveal
      gsap.from(".skills-heading", {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-heading",
          start: "top 85%",
          once: true,
        },
      });

      // Intro paragraph reveal
      gsap.from(".skills-intro > p", {
        y: 25,
        opacity: 0,
        duration: 0.9,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-intro",
          start: "top 85%",
          once: true,
        },
      });

      // Individual skill group reveals
      const groups = gsap.utils.toArray(".skill-group");

      groups.forEach((group) => {
        const info = group.querySelector(".skill-group-info");
        const tags = group.querySelectorAll(".skill-tag");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: group,
            start: "top 85%",
            once: true,
          },
        });

        // Group information
        timeline.from(info, {
          x: -30,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        });

        // Skill tags appear one after another
        timeline.from(
          tags,
          {
            y: 20,
            opacity: 0,
            scale: 0.95,
            duration: 0.5,
            stagger: 0.07,
            ease: "power2.out",
          },
          "-=0.35",
        );
      });

      // Footer reveal
      gsap.from(".skills-footer", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-footer",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="skills-section" id="skills" ref={sectionRef}>
      <div className="skills-container">
        <div className="skills-header">
          <div className="skills-eyebrow">
            <span>02 / EXPERTISE</span>
            <span className="skills-location">WHAT I WORK WITH</span>
          </div>

          <div className="skills-intro">
            <h2 className="skills-heading">
              My technical
              <br />
              <span>toolkit.</span>
            </h2>

            <p>
              A growing collection of technologies, tools and concepts that I
              use to transform ideas into practical solutions.
            </p>
          </div>
        </div>

        <div className="skills-list">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.number}>
              <div className="skill-group-info">
                <span className="skill-number">{group.number}</span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              </div>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-footer">
          <span>ALWAYS LEARNING</span>
          <p>Technology keeps evolving. So do I.</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
