const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        RAKSHAN<span>.</span>
      </a>

      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;