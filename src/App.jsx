import { useEffect, useMemo, useRef, useState } from "react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const skills = [
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Angular",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "AWS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },
];

const highlights = [
  "1.5+ years of full-stack product experience",
  "Backend-heavy development with Node.js + Express.js",
  "JWT auth, RBAC, API integrations, and MongoDB optimization",
  "Built real features in React + Angular production apps",
  "Actively building with Next.js + Python for target role readiness",
];

const projects = [
  {
    title: "Emplomin.io - HRMS Platform",
    stack: "React.js, Node.js, MongoDB, REST APIs",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    detail:
      "Contributed to attendance, leave, payroll input, and performance tracking modules. Implemented secure API-driven flows, geo-fencing punch-in/out behavior, and dashboard performance improvements with lazy loading.",
    liveUrl: "https://your-emplomin-live-link.com",
  },
  {
    title: "Hiromi Restaurant App",
    stack: "React.js, Node.js, MongoDB, REST APIs",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    detail:
      "Built a restaurant web app with menu browsing, table reservation flow, and smooth user interactions for a polished dining brand experience.",
  },
  {
    title: "CineScope - Movie Review Platform",
    stack: "MERN, JWT, Tailwind CSS",
    image:
      "https://images.unsplash.com/photo-1489599904472-af7b15219d5f?auto=format&fit=crop&w=1200&q=80",
    detail:
      "Designed and developed end-to-end full-stack application with user auth, role-based access, review CRUD operations, rating system, and production deployment optimizations.",
  },
];

const certifications = [
  "AWS Cloud Practitioner Foundations",
  "Microsoft Azure Fundamentals (AZ-900)",
  "Microsoft Azure AI Fundamentals (AI-900)",
  "MERN Stack Development Certification (2024)",
  "450+ Data Structures and Algorithms problems solved",
];

const themes = [
  { id: "morning-smooth", label: "Morning Smooth", icon: "🌤️" },
  { id: "evening", label: "Evening", icon: "🌇" },
  { id: "silent-night", label: "Silent Night", icon: "🌙" },
];

const getThemeByCurrentTime = () => {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 16) return "morning-smooth";
  if (hour >= 16 && hour < 20) return "evening";
  return "silent-night";
};

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState(getThemeByCurrentTime);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const themeDropdownRef = useRef(null);

  const yearExp = useMemo(() => "1.5+ Years", []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateCursor = (event) => {
      setCursor({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", updateCursor);
    return () => window.removeEventListener("mousemove", updateCursor);
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(event.target)) {
        setIsThemeOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsThemeOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const smoothScroll = (id) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectedTheme = themes.find((item) => item.id === theme) ?? themes[0];

  return (
    <div className="app">
      <div
        className="cursor-follower"
        style={{ transform: `translate(${cursor.x - 16}px, ${cursor.y - 16}px)` }}
        aria-hidden
      />

      <header className="top-nav">
        <div className="brand">
          <div className="brand-logo">AS</div>
          <div className="brand-text">
            <strong>Abhineet Sharma</strong>
            <span>Associate Developer</span>
          </div>
        </div>
        <nav>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => smoothScroll(item.id)}
              className={activeSection === item.id ? "nav-link active" : "nav-link"}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="theme-manager">
          <div className="theme-select-wrap" ref={themeDropdownRef}>
            <span className="theme-caption">Theme</span>
            <button
              className="theme-trigger"
              type="button"
              onClick={() => setIsThemeOpen((current) => !current)}
              aria-haspopup="listbox"
              aria-expanded={isThemeOpen}
              aria-label="Select portfolio theme"
            >
              <span>{selectedTheme.icon}</span>
              <span>{selectedTheme.label}</span>
              <span className={isThemeOpen ? "theme-caret open" : "theme-caret"}>▾</span>
            </button>
            {isThemeOpen ? (
              <div className="theme-menu" role="listbox" aria-label="Theme options">
                {themes.map((item) => (
                  <button
                    key={item.id}
                    className={theme === item.id ? "theme-option active" : "theme-option"}
                    type="button"
                    onClick={() => {
                      setTheme(item.id);
                      setIsThemeOpen(false);
                    }}
                    role="option"
                    aria-selected={theme === item.id}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="panel hero">
          <p className="eyebrow">Hello, I am</p>
          <h1>Abhineet Sharma</h1>
          <p>
            Associate Software Developer focused on backend-first full-stack systems and
            engaging frontend experiences. I build scalable web apps with clean architecture,
            strong API design, and smooth UI interactions.
          </p>
          <div className="hero-meta">
            <span>{yearExp} Experience</span>
            <span>Node.js + React + Angular</span>
            <span> Next.js + Python</span>
          </div>
        </section>

        <section id="about" className="panel">
          <h2>About Me</h2>
          <p>
            Full Stack Developer with 1.5+ years of hands-on experience building secure and
            scalable web applications in agile teams. My strongest area is backend engineering
            with Node.js and Express.js, including authentication, authorization, API design,
            and performance optimization with MongoDB indexing.
          </p>
          <div className="highlight-grid">
            {highlights.map((point) => (
              <div key={point} className="highlight-card">
                {point}
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="panel">
          <h2>Skills</h2>
          <div className="chip-wrap">
            {skills.map((skill) => (
              <article key={skill.name} className="chip tech-chip">
                <img src={skill.icon} alt={`${skill.name} icon`} />
                <span>{skill.name}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="panel">
          <h2>Experience</h2>
          <article className="timeline-card">
            <div className="timeline-head">
              <h3>Software Development Engineer</h3>
              <span>WebMobril Technologies | Mar 2024 - Present</span>
            </div>
            <ul>
              <li>Developed secure and optimized REST APIs using Node.js and Express.js.</li>
              <li>Implemented JWT authentication, authorization, and role-based access control.</li>
              <li>Improved MongoDB query speed using schema tuning and indexing strategies.</li>
              <li>Contributed to frontend delivery with React.js and Angular applications.</li>
              <li>Integrated third-party APIs, AWS S3 uploads, and Dockerized deployment flows.</li>
            </ul>
          </article>
        </section>

        <section id="projects" className="panel">
          <h2>Projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={project.title} className="project-image" />
                <h3>{project.title}</h3>
                <p className="stack">{project.stack}</p>
                <p>{project.detail}</p>
                {project.liveUrl ? (
                  <a
                    className="project-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Link
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="panel">
          <h2>Certifications & Achievements</h2>
          <div className="cert-grid">
            {certifications.map((item) => (
              <div key={item} className="cert-item">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="panel">
          <h2>Contact</h2>
          <p>
            Open to Associate Developer opportunities with strong emphasis on Next.js and
            Python along with full-stack JavaScript ecosystems.
          </p>
          <a className="contact-btn" href="mailto:abhineetsharma4465@gmail.com">
            Email Me
          </a>
          <p className="contact-meta">Noida, Uttar Pradesh, India | +91 63953 53698</p>
        </section>
      </main>
    </div>
  );
}

export default App;
