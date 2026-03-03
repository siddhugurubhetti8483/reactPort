import { useState } from "react";
import { projects, projectFilters } from "../../data/portfolioData";
import "./Projects.css";
// import OraHRM from "../../assets/Images/orangeHRM.png ";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = projects.filter(
    (p) => activeFilter === "all" || p.category === activeFilter,
  );

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Projects</h2>

        {/* Filters */}
        <div className="project-filters">
          {projectFilters.map((f) => (
            <button
              key={f}
              className={`filter-btn${activeFilter === f ? " active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {filtered.map((project) => (
            <div key={project.id} className="project-card">
              <img
                src={project.img}
                alt={project.title}
                className="project-img"
                onError={(e) => {
                  e.target.src = `https://placehold.co/400x230/6c63ff/ffffff?text=${encodeURIComponent(
                    project.title,
                  )}`;
                }}
              />
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <p>
                  <strong>Tech Stack:</strong> {project.tech}
                </p>
                <div className="project-links">
                  <a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-github"></i> Code
                  </a>
                  <a
                    href={project.docLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-external-link-alt"></i> Documentation
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
