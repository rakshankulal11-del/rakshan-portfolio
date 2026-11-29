const Contact = () => {
  return (
    <section className="contact section" id="contact">
      <div className="section-heading">
        <p>LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>
      </div>

      <div className="contact-content">
        <p>
          Interested in working together or discussing an idea?
          Feel free to reach out.
        </p>

        <div className="contact-links">
          <a href="mailto:your-email@example.com">
            Email Me
          </a>

          <a
            href="https://github.com/rakshankulal11-del"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;