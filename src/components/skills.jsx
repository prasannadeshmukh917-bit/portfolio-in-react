
function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">My Skills</h2>
      <p className="section-subtitle">
        Technologies I work with
      </p>
      
      <div className="skills-container">
        <div className="skill-card">
          <h3>Frontend</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>Bootstrap</li>
            <li>React</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Backend</h3>
          <ul>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>PHP</li>
            <li>Momgo DB</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Tools</h3>
          <ul>
            <li>Git &amp; GitHub</li>
            <li>VS Code</li>
            <li>Figma</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
