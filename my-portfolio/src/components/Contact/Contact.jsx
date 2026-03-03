import { personalInfo } from "../../data/portfolioData";
import "./Contact.css";

const contactItems = [
  {
    icon: "fas fa-envelope",
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: "fas fa-phone",
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
  },
  {
    icon: "fab fa-linkedin",
    label: "LinkedIn",
    value: personalInfo.linkedinDisplay,
    href: personalInfo.linkedin,
  },
  {
    icon: "fab fa-github",
    label: "GitHub",
    value: personalInfo.githubDisplay,
    href: personalInfo.github,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In Touch</h2>

        <div className="contact-container">
          {/* Info Cards */}
          <div className="contact-info">
            {contactItems.map((item, index) => (
              <div key={index} className="contact-item">
                <i className={`${item.icon} contact-icon`}></i>
                <div className="contact-item-text">
                  <h3>{item.label}</h3>
                  <p>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Connect Card */}
          <div className="connect-card">
            <h3>Let&apos;s Connect!</h3>
            <p>
              Feel free to reach out to me via email or LinkedIn. I&apos;m
              always open to discussing new opportunities and collaborations.
            </p>
            <div className="contact-buttons">
              <a href={`mailto:${personalInfo.email}`} className="btn">
                <i className="fas fa-envelope"></i> Send Email
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <i className="fab fa-linkedin"></i> Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
