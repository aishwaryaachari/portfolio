import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-portrait-wrap">
        <div className="about-glow" aria-hidden="true"></div>
        <img
          src="/images/aishu-about-v2.webp"
          alt="Illustrated portrait of Aishwarya Achari looking toward the About Me text"
          className="about-portrait"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Computer Science undergraduate in Mumbai with hands-on experience in
          frontend and full-stack web development. Skilled in JavaScript,
          React.js, HTML, CSS and backend technologies, with experience building
          responsive interfaces, integrating REST APIs and developing
          database-driven applications. Interested in interactive web
          experiences, 3D web technologies and scroll-based animations.
        </p>
      </div>
    </div>
  );
};

export default About;
