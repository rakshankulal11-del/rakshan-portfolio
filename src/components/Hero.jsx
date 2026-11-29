const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-greeting">HELLO, I'M</p>

        <h1>
          Rakshan<span>.</span>
        </h1>

        <h2>Aspiring Software & AI Engineer</h2>

        <p className="hero-description">
          Exploring software development, artificial intelligence
          and intelligent applications.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>

          <a href="#contact" className="btn btn-secondary">
            Contact Me
          </a>

          <a href="/resume.pdf" className="btn btn-secondary" download>
            Download Resume
          </a>
        </div>
      </div>

      <div className="hero-visual">
        {/* Digital twin will be added here later */}
        <div className="avatar-placeholder">
          DIGITAL TWIN
          <span>Coming Soon</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;