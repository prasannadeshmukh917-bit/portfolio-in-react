function Navbar() {
  return (
    <nav class="navbar" style="padding: 30px;">
  <div class="logo">MyPortfolio</div>

  <ul class="nav-links" id="navLinks">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>

  <div class="menu-icon" onclick="toggleMenu()">☰</div>
</nav>
  )}
  export default Navbar