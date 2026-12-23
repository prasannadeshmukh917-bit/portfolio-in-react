


function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Projects</h2>
      <p className="section-subtitle">Some of my recent work</p>

      <div className="projects-container">

        {/* Project 1 */}
        <div className="project-card">
          <img src="/project1.png" alt="Project 1" />

          <div className="project-content">
            <h3>Portfolio Website</h3>
            <p>
              Responsive personal portfolio using HTML, CSS, and JavaScript.
            </p>

            <div className="project-links">
              <a href="#" target="_blank" rel="noreferrer">Live</a>
              <a href="#" target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <img src="/project2.png" alt="Project 2" />

          <div className="project-content">
            <h3>College Notes Website</h3>
            <p>
              Website on which notes, question banks, and PYQs are available.
            </p>

            <div className="project-links">
              <a href="#" target="_blank" rel="noreferrer">Live</a>
              <a href="#" target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <img src="/project3.png" alt="Project 3" />

          <div className="project-content">
            <h3>Restaurant Website</h3>
            <p>
              Responsive restaurant website using HTML, CSS (media queries),
              and JavaScript.
            </p>

            <div className="project-links">
              <a href="#" target="_blank" rel="noreferrer">Live</a>
              <a href="#" target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;
