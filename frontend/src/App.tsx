
import "./App.css";

const projects = [
  {
    title: "AI Study Assistant",
    description: "Building an AI-powered platform that helps students prepare for examinations.",
    skills: ["Python", "React", "FastAPI"],
    role: "2 developers needed",
    category: "Artificial Intelligence",
    initials: "AI",
  },
  {
    title: "Campus Connect",
    description: "A platform connecting students through events, communities and collaboration.",
    skills: ["React", "Node.js", "MongoDB"],
    role: "3 developers needed",
    category: "Web Development",
    initials: "CC",
  },
  {
    title: "Finance Tracker",
    description: "Creating a smart expense tracking and personal finance analytics application.",
    skills: ["Python", "PostgreSQL", "TypeScript"],
    role: "2 developers needed",
    category: "FinTech",
    initials: "FT",
  },
];

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">D</span>
          DevMatch<span className="brand-dot">.</span>
        </a>

        <div className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#projects">Explore Projects</a>
          <a href="#how-it-works">How it works</a>
        </div>

        <div className="nav-actions">
          <button className="login-button">Log in</button>
          <button className="signup-button">Get started</button>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="announcement">
              <span>✦</span> Build better projects together
            </div>

            <h1>
              Find your people.
              <br />
              Build something <span>great.</span>
            </h1>

            <p>
              Discover talented developers, find your perfect hackathon
              teammates, and turn your ideas into real projects.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore projects <span>→</span>
              </a>
              <a href="#how-it-works" className="secondary-button">
                How it works
              </a>
            </div>

            <div className="hero-note">
              <span className="online-dot"></span>
              Your next great collaboration starts here.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card main-card">
              <div className="visual-top">
                <span>✦ TEAM MATCH</span>
                <span className="match-status">Recommended</span>
              </div>

              <div className="profile-row">
                <div className="avatar avatar-one">JD</div>
                <div>
                  <h3>Jordan Davis</h3>
                  <p>Full-stack Developer</p>
                </div>
              </div>

              <div className="match-score">
                <div>
                  <span>Compatibility score</span>
                  <strong>94%</strong>
                </div>
                <div className="score-track">
                  <div></div>
                </div>
              </div>

              <div className="skill-list">
                <span>React</span>
                <span>Python</span>
                <span>FastAPI</span>
                <span>PostgreSQL</span>
              </div>

              <div className="match-footer">
                <span>✦ Great skill alignment</span>
                <span>View profile →</span>
              </div>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon">⚡</span>
              <div>
                <strong>Smart matching</strong>
                <p>Find your ideal team</p>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <div className="mini-avatars">
                <span>AK</span>
                <span>RS</span>
                <span>MP</span>
              </div>
              <div>
                <strong>Better together</strong>
                <p>Build with great people</p>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div>
            <strong>01</strong>
            <span>Create your profile</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Discover opportunities</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Build your team</span>
          </div>
          <div>
            <strong>04</strong>
            <span>Bring ideas to life</span>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND YOUR NEXT CHALLENGE</span>
              <h2>Projects looking for talent<span>.</span></h2>
              <p>Explore exciting ideas and find a team that matches your skills.</p>
            </div>
            <button className="view-all">View all projects →</button>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-card-top">
                  <div className="project-icon">{project.initials}</div>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-skills">
                  {project.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <span>♧ {project.role}</span>
                  <button aria-label={`View ${project.title}`}>→</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <span className="eyebrow">SIMPLE BY DESIGN</span>
          <h2>From idea to team to impact<span>.</span></h2>
          <p>
            Find the right people, combine your strengths and build
            something worth showing the world.
          </p>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">
          <span className="brand-icon">D</span>
          DevMatch<span className="brand-dot">.</span>
        </a>
        <span>Built for developers, by developers.</span>
        <span>© 2026 DevMatch</span>
      </footer>
    </div>
  );
}

export default App;
