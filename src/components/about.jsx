function About() {
  return (
   <section className="about" id="about">
  <div className="about-img">
    {/* <img src="profile.png" alt="About Image"> */}
  </div>

  <div class="about-content">
    <h2>About Me</h2>
    <h3>Web Developer & UI Designer</h3>
    <p>
      I’m Prasanna, a passionate web developer who loves creating
      modern, responsive, and user-friendly websites. I focus on
      clean design, smooth animations, and performance-optimized code.
    </p>

    <p>
      I have experience working with HTML, CSS, JavaScript, and
      modern frameworks. I enjoy learning new technologies and
      turning ideas into reality through code.
    </p>

    <div class="about-info">
      <div><span>📍</span> India</div>
      <div><span>🎓</span> Student / Developer</div>
      <div><span>💼</span> Open to Opportunities</div>
    </div>

    <a href="#contact" class="btn primary">Hire Me</a>
  </div>
</section>
  );
}

export default About;