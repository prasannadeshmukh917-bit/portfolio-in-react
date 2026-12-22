
function Navbar() {
  return (
    <nav className="navbar" style={{ padding: "30px" }}>
      <div className="logo">MyPortfolio</div>

      <ul className="nav-links" id="navLinks">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="menu-icon">☰</div>
    </nav>
  );
}

export default Navbar;
