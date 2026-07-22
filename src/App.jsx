import { useEffect, useState } from 'react';
import './styles.css';
import heroImage from '../images/portfolio.png';
import profileImage from '../images/about.png';
import cveImage from '../images/cve.png';
import kycImage from '../images/kyc.png';
import courseImage from '../images/course.png';
import cameraImage from '../images/camera.png';
import talks1 from '../images/talks1.jpeg';
import talks2 from '../images/talks2.jpeg';
import talks3 from '../images/talks3.jpeg';
import talks4 from '../images/talks4.jpeg';
import talks5 from '../images/talks5.jpeg';
import talks6 from '../images/talks6.jpeg';
import talks7 from '../images/talks7.jpeg';
import talks8 from '../images/talks8.jpeg';

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const createPlaceholder = (label, accent = '#ffffff') => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#090909" />
      <rect x="70" y="90" width="660" height="320" rx="26" fill="#111111" stroke="#222222" stroke-width="2" />
      <circle cx="180" cy="215" r="64" fill="${accent}" fill-opacity="0.14" />
      <path d="M143 278h140" stroke="${accent}" stroke-width="6" stroke-linecap="round" />
      <path d="M143 318h92" stroke="${accent}" stroke-width="6" stroke-linecap="round" opacity="0.75" />
      <text x="400" y="430" text-anchor="middle" fill="#f0f0f0" font-size="24" font-family="Arial, sans-serif" letter-spacing="3">${label}</text>
    </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const showcaseProjects = [
  {
    tab: 'CVE Finder',
    url: 'akash.dev/showcase/cve-finder',
    category: 'Cyber Security',
    title: 'CVE Finder',
    description:
      'A web application that allows users to search and explore Common Vulnerabilities and Exposures (CVEs). Built with a clean interface, instant search capabilities, and responsive layouts to simplify vulnerability research.',
    tech: ['HTML', 'CSS', 'JavaScript', 'API'],
    image: cveImage,
    showLive: true,
    live: 'https://cvefinder.cappriciosec.com',
    showCode: false,
    code: ''
  },
  {
    tab: 'KYC Portal',
    url: 'akash.dev/showcase/kyc',
    category: 'Frontend Development',
    title: 'KYC Verification Portal',
    description:
      'Designed and developed a responsive KYC interface with modern UI components, form validation, and document upload flow. Focused on usability, responsiveness, and accessibility.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: kycImage,
    showLive: true,
    live: 'https://university.cappriciosec.com/certificates/',
    showCode: false,
    code: ''
  },
  {
    tab: 'Course Site',
    url: 'akash.dev/showcase/course',
    category: 'Landing Page',
    title: 'Course Landing Page',
    description:
      'Built a modern landing page for an online course platform featuring responsive layouts, engaging call-to-actions, and a conversion-focused user experience.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: courseImage,
    showLive: true,
    live: 'https://university.cappriciosec.com/cehpte.html',
    showCode: false,
    code: ''
  },
  {
    tab: 'Camera Demo',
    url: 'akash.dev/showcase/camera',
    category: 'Cyber Security',
    title: 'Camera Security Demonstration',
    description:
      'Educational proof-of-concept demonstrating browser camera permissions and webcam security awareness. Created strictly for ethical learning and cybersecurity education.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: cameraImage,
    showLive: false,
    live: '',
    showCode: true,
    code: 'https://github.com/Cappricio-Securities/camjacking'
  }
];

const androidProjects = [
  {
    name: 'Parent Control',
    icon: 'P',
    description: 'Parental monitoring application built using Kotlin with a polished Android UI focused on privacy and usability.',
    tech: ['Kotlin', 'Firebase', 'MVVM', 'Material 3'],
    badge: 'Private Project'
  },
  {
    name: 'HVAC Toolkit',
    icon: '❄️',
    description:
      'Developed enterprise Android features for the HVAC Toolkit used internally within Lennox India Technology Centre. Contributed to feature implementation, UI enhancements, and application improvements while working in a corporate development environment. Due to company confidentiality, the source code and repository cannot be shared.',
    tech: ['Kotlin', 'SQLite', 'Material UI'],
    badge: 'Corporate Project • Proprietary'
  },
  {
    name: 'App Scanner',
    icon: '🔎',
    description:
      'Android application designed to scan installed applications and display package information, permissions, and application details for security analysis. Built as a cybersecurity utility for educational purposes.',
    tech: ['Kotlin', 'Android SDK', 'Material Design'],
    badge: 'Private Project'
  },
  {
    name: 'Expense Calculator',
    icon: '💰',
    description:
      'Built a unique mobile-first expense calculator using HTML, CSS, and JavaScript with a fully responsive app-like interface. Designed specifically for smartphones, providing a lightweight Progressive Web App experience for tracking and calculating expenses.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    github: 'https://github.com/Ak4sh2523'
  }
];

const engagementItems = [
  { image: talks1, alt: 'Awareness engagement' },
  { image: talks2, alt: 'Keynote event' },
  { image: talks3, alt: 'Mentoring session' },
  { image: talks4, alt: 'Workshops' },
  { image: talks5, alt: 'Technical sessions' },
  { image: talks6, alt: 'University events' }
];

export default function App() {
  const [activeProject, setActiveProject] = useState(0);
  const [activeView, setActiveView] = useState('frontend');
  const [activeSection, setActiveSection] = useState('home');
  const [activeAndroidProject, setActiveAndroidProject] = useState(null);
  const [splashProject, setSplashProject] = useState(null);
  const [displayName, setDisplayName] = useState('AKASH');

  const currentProject = showcaseProjects[activeProject];

  useEffect(() => {
    let iteration = 0;
    const target = 'AKASH';
    const interval = window.setInterval(() => {
      const next = target
        .split('')
        .map((letter, index) => (index < iteration ? target[index] : letters[Math.floor(Math.random() * 26)]))
        .join('');
      setDisplayName(next);
      iteration += 1 / 3;
      if (iteration >= target.length) {
        window.clearInterval(interval);
        setDisplayName(target);
      }
    }, 60);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openAndroidProject = project => {
    setSplashProject(project);
    window.setTimeout(() => {
      setActiveAndroidProject(project);
      setSplashProject(null);
    }, 700);
  };

  const closeAndroidProject = () => setActiveAndroidProject(null);

  return (
    <div className="container">
      <nav>
        <a className={`nav-link ${activeSection === 'works' ? 'active' : ''}`} href="#works">
          Works
        </a>
        <a className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} href="#about">
          About
        </a>
        <a className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} href="#contact">
          Contact
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="top">
          <h1 className="scramble" onMouseEnter={() => setDisplayName('AKASH')}>
            {displayName}
          </h1>
        </div>

        <div className="bottom">
          <div className="image-box">
            <img src={heroImage} alt="Portfolio preview" />
          </div>
          <div className="side-text">Android App Developer Frontend Developer UI/UX Designer</div>
        </div>
      </section>

      <section className="about" id="about">
        <h2 className="about-heading">ABOUT</h2>
        <div className="about-divider" />
        <div className="about-content">
          <div className="about-left">
            <h3 className="about-statement">
              Frontend Developer, Kotlin Developer, UI/UX Designer & Cybersecurity Enthusiast.
            </h3>
            <div className="about-description">
              <p>
                Passionate about building modern web experiences with a strong focus on UI/UX design. I create digital products that are not only visually appealing but also functional, responsive, and user-focused.
              </p>
              <p>
                With experience in HTML, CSS, JavaScript, React, and Kotlin for Android development, I enjoy building responsive web applications and intuitive mobile experiences. I’m also interested in cybersecurity and web technologies, ensuring that performance, usability, and security go hand in hand.
              </p>
              <p>
                I believe in writing clean, maintainable code, following thoughtful design principles, and creating products that deliver a great user experience.
              </p>
            </div>
            <div className="about-signature">Akash K</div>
            <div className="about-skills">
              {['React', 'Kotlin', 'HTML', 'CSS', 'JavaScript', 'UI/UX', 'Cybersecurity'].map(skill => (
                <div className="skill-tag" key={skill}>
                  {skill}
                </div>
              ))}
            </div>
          </div>
          <div className="about-right">
            <div className="about-image-container">
              <img src={profileImage} alt="Akash" />
            </div>
          </div>
        </div>
      </section>

      <section className="showcase" id="works">
        <div className="showcase-header">
          <span className="section-tag">Portfolio</span>
          <h2 className="showcase-heading">Featured Showcase</h2>
          <p className="showcase-subtitle">
            A collection of selected frontend and cybersecurity projects. Hover or click a browser tab to preview each project.
          </p>
        </div>

        <div className="showcase-switch">
          <button className={`switch-btn ${activeView === 'frontend' ? 'active' : ''}`} onClick={() => setActiveView('frontend')}>
            💻 Frontend
          </button>
          <button className={`switch-btn ${activeView === 'android' ? 'active' : ''}`} onClick={() => setActiveView('android')}>
            📱 Android
          </button>
        </div>

        {activeView === 'frontend' ? (
          <>
            <div className="browser">
              <div className="browser-top">
                <div className="browser-left">
                  <div className="dot red" />
                  <div className="dot yellow" />
                  <div className="dot green" />
                  <div className="browser-nav">
                    <span>↻</span>
                  </div>
                </div>
                <div className="address-bar">
                  <span className="lock">🔒</span>
                  <span>{currentProject.url}</span>
                </div>
              </div>

              <div className="browser-tabs">
                {showcaseProjects.map((project, index) => (
                  <div
                    key={project.tab}
                    className={`browser-tab ${activeProject === index ? 'active' : ''}`}
                    onMouseEnter={() => setActiveProject(index)}
                    onClick={() => setActiveProject(index)}
                  >
                    <span className="tab-icon">📄</span>
                    <span>{project.tab}</span>
                  </div>
                ))}
              </div>

              <div className="browser-screen">
                <img src={currentProject.image} alt={currentProject.title} />
              </div>
            </div>

            <div className="project-info-area">
              <span className="project-category">{currentProject.category}</span>
              <h3 className="project-title">{currentProject.title}</h3>
              <p className="project-description">{currentProject.description}</p>
              <div className="project-tech">
                {currentProject.tech.map(item => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="project-buttons">
                {currentProject.showLive ? (
                  <a href={currentProject.live} className="project-btn" target="_blank" rel="noreferrer">
                    Live Demo ↗
                  </a>
                ) : null}
                {currentProject.showCode ? (
                  <a href={currentProject.code} className="project-btn secondary" target="_blank" rel="noreferrer">
                    Source Code
                  </a>
                ) : null}
              </div>
            </div>
          </>
        ) : (
          <div className="phone">
            <div className="phone-top">
              <div className="camera" />
            </div>
            <div className="phone-screen">
              {activeAndroidProject ? (
                <div className="app-screen">
                  <div className="app-toolbar">
                    <button onClick={closeAndroidProject}>←</button>
                    <span>{activeAndroidProject.name}</span>
                  </div>
                  <div className="app-content">
                    <div className="large-app-icon">{activeAndroidProject.icon}</div>
                    <h2>{activeAndroidProject.name}</h2>
                    <p>{activeAndroidProject.description}</p>
                    <div className="app-tech">
                      {activeAndroidProject.tech.map(tech => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    {activeAndroidProject.badge ? <div className="app-badge">{activeAndroidProject.badge}</div> : null}
                    {activeAndroidProject.github ? (
                      <a className="github-btn" href={activeAndroidProject.github} target="_blank" rel="noreferrer">
                        GitHub ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : (
                <>
                  <div className="phone-header">Android Apps</div>
                  <div className="apps-grid">
                    {androidProjects.map(project => (
                      <div className="app" key={project.name} onClick={() => openAndroidProject(project)}>
                        <div className="app-icon">{project.icon}</div>
                        <span>{project.name}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
              {splashProject ? (
                <div className="splash-screen">
                  <div className="splash-icon">{splashProject.icon}</div>
                  <h2>{splashProject.name}</h2>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </section>

      <section className="engagements" id="engagements">
        <div className="engagements-intro">
          <span className="section-tag">Professional</span>
          <h2 className="showcase-heading">Professional Engagements</h2>
          <p className="showcase-subtitle">
            A curated showcase of speaking, mentoring, and awareness initiatives in a refined marquee format.
          </p>
        </div>

        <div className="engagements-marquee">
          <div className="engagements-track">
            {[...engagementItems, ...engagementItems].map((item, index) => (
              <article className="engagement-card" key={`${item.alt}-${index}`}>
                <img src={item.image} alt={item.alt} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-top">
          <span className="section-tag">Contact</span>
          <h2 className="contact-title">
            LET'S BUILD
            <br />
            SOMETHING
            <br />
            AMAZING.
          </h2>
          <p className="contact-subtitle">
            Currently available for Frontend Development, Android Development, UI/UX Design and Freelance Projects.
          </p>
        </div>

        <div className="contact-links">
          <a href="mailto:akashkarthi620@gmail.com" className="contact-link">
            <span>Email</span>
            <div>
              <small>akashkarthi620@gmail.com</small>
            </div>
          </a>
          <a href="https://github.com/Ak4sh2523" target="_blank" rel="noreferrer" className="contact-link">
            <span>GitHub</span>
            <div>
              <small>github.com/Ak4sh2523</small>
            </div>
          </a>
          <a href="https://linkedin.com/in/akash-k-83223b224" target="_blank" rel="noreferrer" className="contact-link">
            <span>LinkedIn</span>
            <div>
              <small>linkedin.com/in/akash-k-83223b224</small>
            </div>
          </a>
          <a href="https://instagram.com/akash_kartiik" target="_blank" rel="noreferrer" className="contact-link">
            <span>Instagram</span>
            <div>
              <small>instagram.com/akash_kartiik</small>
            </div>
          </a>
        </div>

        <div className="footer">
          <p>Designed & Developed by Akash © 2026</p>
        </div>
      </section>
    </div>
  );
}
