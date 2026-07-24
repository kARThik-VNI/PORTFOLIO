import "../styles/projects.css";

export default function Projects() {

  const projects = [
    {
      title: "AI-Based Personalized Financial Tracker",
      description:
        "A full-stack finance management application that helps users manage expenses, monitor spending habits, and plan budgets efficiently using the MERN Stack.",
      tech: "React • Node.js • Express • MongoDB • JavaScript"
    },
    {
      title: "Blockchain-Based Crowdfunding Platform",
      description:
        "A secure crowdfunding platform powered by blockchain technology with campaign creation, contribution tracking, and transparent transaction management.",
      tech: "React • Node.js • MongoDB • Blockchain"
    }
  ];

  return (
    <section className="projects" id="projects">

      <h2>Projects</h2>

      <div className="project-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <div className="project-image">
              <img
                src="https://placehold.co/600x350"
                alt={project.title}
              />
            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span>{project.tech}</span>

              <div className="project-buttons">

                <button>GitHub</button>

                

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}