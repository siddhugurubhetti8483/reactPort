import { experiences } from "../../data/portfolioData";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Work Experience</h2>

        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-content">
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                {exp.sub && <h4>{exp.sub}</h4>}
                <p className="date">{exp.date}</p>
                <ul>
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
