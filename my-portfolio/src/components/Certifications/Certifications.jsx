import { certifications } from "../../data/portfolioData";
import "./Certifications.css";

const Certifications = () => {
  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <h2>Certifications &amp; Courses</h2>

        <div className="certifications-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="certification-card">
              <i className="fas fa-award cert-award-icon"></i>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
              <p>{cert.year}</p>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-link"
              >
                <i className="fas fa-external-link-alt"></i>
                <span className="tooltiptext">View Certificate</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
