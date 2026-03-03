import { personalInfo, education } from "../../data/portfolioData";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About</h2>

        <div className="about-container">
          {/* ---- Left: About Info ---- */}
          <div className="about-content">
            <h3 className="about-subtitle">
              SOFTWARE DEVELOPER &amp; QA AUTOMATION ENGINEER
            </h3>
            {/*about-subtitle */}
            <h1 className="about-title">
              I am <span>{personalInfo.name}</span>.
            </h1>
            {/* about-title */}

            <div className="about-text">
              <p>{personalInfo.aboutText}</p>
            </div>

            <div className="about-details">
              <div className="detail-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>Location: {personalInfo.location}</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-briefcase"></i>
                <span>Experience: {personalInfo.experience}</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-code"></i>
                <span>Specialization: {personalInfo.specialization}</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-certificate"></i>
                <span>Certifications: {personalInfo.certificationCount}</span>
              </div>
            </div>

            <div className="about-buttons">
              <a href="#skills" className="btn">
                MY SKILLS
              </a>
              <a
                href={personalInfo.resumeUrl}
                className="btn btn-outline"
                download
              >
                DOWNLOAD RESUME
              </a>
            </div>
          </div>

          {/* ---- Right: Education ---- */}
          <div className="education-in-about">
            <h3 className="education-title">
              <i className="fas fa-graduation-cap"></i> Education
            </h3>

            <div className="education-items">
              {education.map((edu, index) => (
                <div key={index} className="education-item">
                  <div className="education-degree">
                    {edu.degree}
                    {edu.current && (
                      <span className="education-badge">Current</span>
                    )}
                  </div>
                  <div className="education-institute">{edu.institute}</div>
                  <div className="education-details">
                    <span className="education-duration">
                      <i className="fas fa-calendar-alt"></i>
                      {edu.duration}
                    </span>
                    <span className="education-location">
                      <i className="fas fa-map-marker-alt"></i>
                      {edu.location}
                    </span>
                    {edu.percentage && (
                      <span className="education-percentage">
                        <i className="fas fa-percentage"></i>
                        {edu.percentage}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
