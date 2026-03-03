import { skills } from "../../data/portfolioData";
import "./Skills.css";

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Technical Skills</h2>

        <div className="skills-container">
          {skills.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>
                <i className={`${category.icon} cat-icon`}></i>
                {category.title}
              </h3>

              <div className="skill-items">
                {category.items.map((item, i) => (
                  <div key={i} className="skill-item">
                    <i className={item.icon}></i>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
