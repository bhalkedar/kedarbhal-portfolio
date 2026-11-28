import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Education.css";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    period: "2025 — 2028",
    level: "UNDERGRADUATE",
    degree: "B.E. Computer Engineering",
    institution: "LDRP Institute of Technology and Research",
    university: "KSV University · Gandhinagar, Gujarat",
    detail: "Currently pursuing · 5th Semester",
  },
  {
    period: "2022 — 2025",
    level: "DIPLOMA",
    degree: "Diploma in Information Technology",
    institution: "Sir B.P.T.I.",
    university: "Gujarat, India",
    detail: "CGPI · 7.32",
  },
];

const achievements = [
  {
    number: "01",
    title: "Smart India Hackathon",
    subtitle: "SIH Finalist",
    description:
      "Recognized as a finalist in Smart India Hackathon, a national-level innovation and problem-solving competition.",
    category: "HACKATHON",
  },
  {
    number: "02",
    title: "Robofest 4.0",
    subtitle: "Finalist · Rover Category",
    description:
      "Reached the finalist stage of Robofest 4.0 in the Rover Category, showcasing innovation and problem-solving in robotics.",
    category: "ROBOTICS",
  },
  {
    number: "03",
    title: "West Zone AIU Event",
    subtitle: "KAV Team Member",
    description:
      "Represented the KAV team at the West Zone AIU event hosted by Shri Govind Guru University, Godhra.",
    category: "TABLE TENNIS",
  },
  {
    number: "04",
    title: "Concourse DAIICT Tournament",
    subtitle: "Runner-Up",
    description:
      "Achieved Runner-Up position at the Concourse DAIICT Tournament.",
    category: "TABLE TENNIS",
  },
];

function Education() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Section eyebrow
      gsap.from(".education-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".education-section",
          start: "top 80%",
          once: true,
        },
      });

      // Main heading
      gsap.from(".education-heading", {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".education-heading",
          start: "top 85%",
          once: true,
        },
      });

      // Introduction paragraph
      gsap.from(".education-intro > p", {
        y: 25,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".education-intro",
          start: "top 85%",
          once: true,
        },
      });

      // Education timeline
      const educationItems = gsap.utils.toArray(".education-item");

      educationItems.forEach((item) => {
        const content = item.querySelector(".education-item-content");
        const marker = item.querySelector(".education-marker");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        });

        timeline
          .from(marker, {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
          })
          .from(
            content,
            {
              x: 30,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
            },
            "-=0.2",
          );
      });

      // Achievements
      const achievementItems = gsap.utils.toArray(".achievement-item");

      achievementItems.forEach((item) => {
        const top = item.querySelector(".achievement-top");
        const title = item.querySelector("h4");
        const subtitle = item.querySelector(".achievement-subtitle");
        const description = item.querySelector("p");
        const bottom = item.querySelector(".achievement-bottom");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        });

        timeline
          .from(item, {
            y: 30,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
          })
          .from(
            [top, title, subtitle, description, bottom],
            {
              y: 15,
              opacity: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.35",
          );
      });

      // Journey note
      gsap.from(".journey-note", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".journey-note",
          start: "top 88%",
          once: true,
        },
      });

      // Footer
      gsap.from(".education-footer", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".education-footer",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="education-section" id="education" ref={sectionRef}>
      <div className="education-container">
        <div className="education-header">
          <div className="education-eyebrow">
            <span>04 / MY JOURNEY</span>
            <span>EDUCATION & RECOGNITION</span>
          </div>

          <div className="education-intro">
            <h2 className="education-heading">
              Learning.
              <br />
              <span>Growing.</span>
              <br />
              Achieving.
            </h2>

            <p>
              Every step in my journey has helped shape how I think, learn and
              approach new challenges — both inside and outside the classroom.
            </p>
          </div>
        </div>

        <div className="education-content">
          {/* Education */}
          <div className="education-column">
            <div className="journey-section-heading">
              <span>01</span>
              <h3>Education</h3>
            </div>

            <div className="education-timeline">
              {education.map((item) => (
                <article className="education-item" key={item.period}>
                  <div className="education-marker">
                    <span />
                  </div>

                  <div className="education-item-content">
                    <span className="education-period">{item.period}</span>

                    <span className="education-level">{item.level}</span>

                    <h4>{item.degree}</h4>

                    <p className="education-institution">{item.institution}</p>

                    <p className="education-university">{item.university}</p>

                    <span className="education-detail">{item.detail}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="achievements-column">
            <div className="journey-section-heading">
              <span>02</span>
              <h3>Achievements</h3>
            </div>

            <div className="achievements-list">
              {achievements.map((item) => (
                <article className="achievement-item" key={item.number}>
                  <div className="achievement-top">
                    <span>{item.number} / RECOGNITION</span>
                    <span>{item.category}</span>
                  </div>

                  <h4>{item.title}</h4>

                  <span className="achievement-subtitle">{item.subtitle}</span>

                  <p>{item.description}</p>

                  <div className="achievement-bottom">
                    {item.category === "TABLE TENNIS" ? (
                      <>
                        <span>DISCIPLINE</span>
                        <span>DEDICATION</span>
                        <span>TEAMWORK</span>
                      </>
                    ) : (
                      <>
                        <span>INNOVATION</span>
                        <span>PROBLEM SOLVING</span>
                        <span>TEAMWORK</span>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="journey-note">
              <span>BEYOND THE CLASSROOM</span>
              <p>
                From technology competitions and robotics to sports, I believe
                growth comes from exploring different challenges, working with
                people and staying curious.
              </p>
            </div>
          </div>
        </div>

        <div className="education-footer">
          <span>THE JOURNEY CONTINUES</span>
          <p>Still learning. Still building. Always improving.</p>
        </div>
      </div>
    </section>
  );
}

export default Education;
