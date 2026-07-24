import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-tag">
          SOFTWARE ENGINEER
        </p>

        <h1>
          Hi, I'm <br />
          <span>Karthik Gowda</span>
        </h1>

        <p className="hero-desc">
          Final-year Computer Science Engineering student specializing in
          Full Stack Development using the MERN Stack. Passionate about
          creating modern web applications with clean UI and scalable
          architecture.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a
            href="/Resume.pdf"
            className="secondary-btn"
            target="_blank"
          >
            Resume
          </a>
        </div>

      </div>

      <div className="hero-image">

        <img
          src="/profile.jpg"
          alt="Karthik"
        />

      </div>
    </section>
  );
}