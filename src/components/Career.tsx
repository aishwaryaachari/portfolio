import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>Hari Om Thalassic Pvt. Ltd.</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Developed and enhanced full-stack web application features using
              React.js and backend technologies. Built responsive UI components,
              integrated frontend functionality with backend services, and
              worked on feature development, testing, debugging and code
              maintenance using Git.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Developer Intern</h4>
                <h5>UR Global Resume (Data Analyst / NLP Developer)</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed a Python-based AI resume analyzer using NLP to extract
              skills and generate resume insights. Worked on resume parsing,
              skill analysis, structured feedback generation and WhatsApp
              automation using the Twilio API.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Sc. in Computer Science</h4>
                <h5>Pillai College of Arts, Commerce and Science</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Undergraduate Computer Science education with focus on web
              development, data structures, object-oriented programming,
              databases and Data Science &amp; Analytics.
            </p>
          </div>
        </div>
        <div className="achievements-container">
          <h3>Achievements &amp; Certifications</h3>
          <ul>
            <li>
              <strong>2nd Place, HACKOCOLYPSE 3.0 (2026)</strong> — KAVACH, an
              Agentic AI-based Cybersecurity &amp; Financial Defence System
              featuring nine specialist agents, machine learning, network graph
              intelligence and preventive payment protection.
            </li>
            <li>
              <strong>3rd Place, Hackathon</strong> — STREE RAKSHAK, a full-stack
              Women's Safety SOS application with real-time alerting and backend
              optimization.
            </li>
            <li>
              <strong>Aavishkar 2026–27</strong> — STREE RAKSHAK selected for
              poster presentation under Engineering and Technology.
            </li>
            <li>
              <strong>Deloitte Australia</strong> — Data Science &amp; Analytics
              Virtual Experience certification.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Career;
