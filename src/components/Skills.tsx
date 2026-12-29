import "./styles/Skills.css";

const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java", "JavaScript", "C#", "SQL"],
  },
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "React.js", "TypeScript"],
  },
  {
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "Django",
      "Flask",
      "FastAPI",
      "REST APIs",
    ],
  },
  {
    title: "Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Oracle",
      "PL/SQL",
    ],
  },
  {
    title: "Data Engineering & Analytics",
    skills: [
      "Data Cleaning",
      "Data Processing",
      "Data Modeling",
      "EDA",
      "Data Visualization",
    ],
  },
  {
    title: "Data Tools",
    skills: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Excel",
      "Power BI",
      "Tableau",
    ],
  },
  {
    title: "Tools & Concepts",
    skills: ["Git", "GitHub", "Postman", "Data Structures", "OOP", "DBMS"],
  },
];

const Skills = () => {
  return (
    <div className="skills-section section-container" id="skills">
      <h2>
        Skills <span>&</span> Tools
      </h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skills-group" key={group.title}>
            <h4>{group.title}</h4>
            <div className="skills-tags">
              {group.skills.map((skill) => (
                <span className="skills-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
