import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "ROBO RESCUE",
    category: "2D Multi-Level Adventure Game",
    tools: "C#, .NET Framework 4.8, Windows Forms, System.Drawing",
    features:
      "Three-level spaceship rescue game (Spaceship Lab, Engine Room, Core Chamber) with double jumping, patrolling/hunter robots, moving lasers, combo scoring, near-miss bonuses, screen shake, persistent best score, and all sprites drawn in code with zero external assets.",
    image: "/images/ROBORESCUE.png",
  },
  {
    title: "CODEBOUND",
    category: "AI-Powered Coding Survival Game",
    tools: "Python 3.9+, Flask, SQLite, HTML5 Canvas, Vanilla JS",
    features:
      "Learn Python offline with AI mentor PYRA across Teaching, Drill, Trial, and Run phases, plus AI vs Human duels, sandboxed subprocess grading, AST error analysis, 5-tier progressive hints, and adaptive retraining.",
    image: "/images/CODEBOUND.png",
  },
  {
    title: "STREE-RAKSHAK (स्त्री-रक्षक)",
    category: "Women's Safety & Rapid Response Ecosystem",
    tools: "Flutter, Dart, NestJS, TypeScript, Socket.IO, MongoDB, React, Tailwind",
    features:
      "1-tap & shake SOS, SHA-256 sealed Blackbox Audio Vault, Bluetooth Stalker Radar, live GPS telemetry, offline SIM SMS broadcast, red-zone geofencing, and a MapTiler admin command center.",
    image: "/images/STREERAKSHAK.png",
  },
  {
    title: "KAVACH",
    category: "AI-Powered Financial Fraud Detection & Prevention",
    tools: "Python, FastAPI, MongoDB, React, Tailwind, Recharts, Cytoscape.js, Flutter",
    features:
      "Synthetic fraud-defence ecosystem with Pre-Payment Interception, Digital Loan App X-Ray, 9-agent orchestrator, Isolation Forest & NetworkX fraud graph, AI Scam Conversation & Voice Detectors, Loan Agreement Analyzer, and Emergency Protection Mode.",
    image: "/images/KAVACH.png",
  },
  {
    title: "Apple Headphones Website",
    category: "Product Showcase Website",
    tools: "Frontend Web Design",
    features: "Interactive product showcase website for Apple headphones.",
    image: "/images/placeholder.webp",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = Math.max(
        0,
        rect.width * box.length - (rectLeft + parentWidth) + padding
      );
    }

    setTranslateX();

    if (translateX <= 0) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>
                  {project.tools}. {project.features}
                </p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
