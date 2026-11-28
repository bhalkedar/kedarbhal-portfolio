
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top 80%",
        },
      });

      gsap.from(".contact-heading", {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-heading",
          start: "top 85%",
        },
      });

      gsap.from(".contact-content > *", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-content",
          start: "top 85%",
        },
      });

      gsap.from(".contact-footer", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".contact-footer",
          start: "top 95%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Frontend validation only.
    // Email delivery will be connected through the backend later.
    setSubmitted(true);
  };

  return (
    <section
      className="contact-section"
      id="contact"
      ref={sectionRef}
    >
      <div className="contact-container">
        <div className="contact-eyebrow">
          <span>05 / GET IN TOUCH</span>
          <span>LET'S CONNECT</span>
        </div>

        <div className="contact-intro">
          <h2 className="contact-heading">
            Have an idea?
            <br />
            <span>Let's make</span>
            <br />
            it happen.
          </h2>

          <p>
            Whether it's an interesting project, a collaboration,
            a new opportunity or just a conversation about technology,
            I'd love to hear from you.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-details">
            <div className="contact-detail-item">
              <span className="contact-label">EMAIL ME AT</span>
              <a href="mailto:bhalkedar007@gmail.com">
                bhalkedar007@gmail.com
                <span>↗</span>
              </a>
            </div>

            <div className="contact-detail-item">
              <span className="contact-label">FIND ME ONLINE</span>

              <div className="contact-socials">
                <a
                  href="https://www.linkedin.com/in/kedar-b-092745305"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <span>↗</span>
                </a>

                <a
                  href="https://github.com/bhalkedar"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <span>↗</span>
                </a>
              </div>
            </div>

            <div className="contact-note">
              <span>BASED IN</span>
              <p>Gujarat, India</p>
              <span>OPEN TO</span>
              <p>Projects · Collaboration · Opportunities</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <span>01 / SEND A MESSAGE</span>
              <p>Tell me a little about what you have in mind.</p>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">YOUR EMAIL</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">SUBJECT</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What's this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              <span>Send Message</span>
              <span className="contact-submit-arrow">↗</span>
            </button>

            {submitted && (
              <p className="contact-form-feedback" role="status">
                Your message is ready, but email delivery hasn't been
                connected yet. Please email me directly for now.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
