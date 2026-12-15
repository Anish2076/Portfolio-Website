const { useState } = React;

function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigateToSection = (event, sectionId) => {
    event.preventDefault();
    setIsMenuOpen(false);

    const section = document.getElementById(sectionId);
    if (!section) {
      console.error(`Portfolio section not found: ${sectionId}`);
      return;
    }

    window.history.pushState({ portfolioView: true }, '', `#${sectionId}`);
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const projects = [
    {
      id: 1,
      name: 'Freelancing Website (Webora Technologies)',
      type: 'Freelancing website · Webora Technologies',
      description: "Designed and built a responsive website for Webora Technologies. It presents the company's services, explains its project workflow, and gives small businesses a clear way to enquire.",
      url: 'https://anish2076.github.io/Webora-Technologies/',
    },
  ];

  const skillGroups = [
    { category: 'Programming', skills: ['Java', 'JavaScript (Basics)'] },
    { category: 'Frontend Development', skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'] },
    { category: 'Backend Development', skills: ['Java', 'PHP (Learning)'] },
    { category: 'Database', skills: ['MySQL', 'SQL Fundamentals'] },
    { category: 'Tools', skills: ['Git', 'GitHub', 'VS Code'] },
    { category: 'UI/UX Design', skills: ['Figma', 'Wireframing', 'Prototyping'] },
    { category: 'Professional Skills', skills: ['Digital marketing', 'Multi-platform social media management', 'Website creation and development support'] },
  ];

  const strengths = [
    'Willingness to learn and adapt to new technologies',
    'Communication and teamwork',
    'Problem-solving and logical thinking',
    'Learning through hands-on projects',
  ];

  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'anishjogi10@gmail.com', link: 'mailto:anishjogi10@gmail.com' },
    { icon: '📱', label: 'Phone', value: '+91 8217634422', link: 'tel:+918217634422' },
    { icon: '📍', label: 'Location', value: 'Bangalore, India', link: null },
  ];

  const socialLinks = [
    { icon: '💻', name: 'GitHub', url: 'https://github.com/Anish2076' },
    { icon: '💼', name: 'LinkedIn', url: 'https://www.linkedin.com/in/anish-kumar-m-876478302/' },
  ];

  return (
      <div className="portfolio-page">
    <main className="portfolio-layout">
      <section className="portfolio-panel portfolio-left">
        <nav className="navbar" aria-label="Main navigation">
          <div className="nav-container">
            <button
              className="menu-toggle"
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="primary-navigation"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <a className="logo" href="#home" aria-label="Anish Kumar M, home" onClick={event => navigateToSection(event, 'home')}>
              <span className="logo-mark" aria-hidden="true">A</span>
              <span className="logo-name">Anish Kumar M</span>
            </a>
            <ul id="primary-navigation" className={`nav-menu${isMenuOpen ? ' is-open' : ''}`}>
              <li><a href="#home" onClick={event => navigateToSection(event, 'home')}>Home</a></li>
              <li><a href="#about" onClick={event => navigateToSection(event, 'about')}>About</a></li>
              <li><a href="#experience" onClick={event => navigateToSection(event, 'experience')}>Experience</a></li>
              <li><a href="#skills" onClick={event => navigateToSection(event, 'skills')}>Skills</a></li>
              <li><a href="#certificates" onClick={event => navigateToSection(event, 'certificates')}>Certificates</a></li>
              <li><a href="#projects" onClick={event => navigateToSection(event, 'projects')}>Projects</a></li>
              <li><a href="#contact" onClick={event => navigateToSection(event, 'contact')}>Contact</a></li>
            </ul>
          </div>
        </nav>

        <div className="panel-main">
          <section id="home" className="hero">
            <div className="hero-content">
              <div className="hero-text">
                <div className="hero-topline">
                  <span>Anish Kumar M · Portfolio</span>
                  <span>Bangalore, India</span>
                </div>
                <div className="hero-stage">
                  <div className="hero-image">
                    <img src="my profile pic cutout.png" alt="Anish Kumar M in a suit" className="profile-img" />
                  </div>
                  <div className="hero-heading">
                    <h1 className="hero-title"><span className="hero-name-first">Anish</span><span className="hero-name-last">Kumar M</span></h1>
                    <p className="hero-role">Web developer · Responsive web design</p>
                  </div>
                </div>
                <div className="hero-details">
                  <div className="hero-intro">
                    <p className="hero-eyebrow"><span className="status-dot" aria-hidden="true"></span> Open to freelance projects</p>
                    <p className="hero-subtitle">I build clear, responsive websites with HTML, CSS, and JavaScript. I focus on thoughtful layouts and smooth experiences across desktop and mobile.</p>
                    <div className="hero-actions">
                      <a className="cta-btn" href="#projects" onClick={event => navigateToSection(event, 'projects')}>Explore my work <span aria-hidden="true">↗</span></a>
                      <a className="text-link" href="#contact" onClick={event => navigateToSection(event, 'contact')}>Start a project <span aria-hidden="true">↗</span></a>
                    </div>
                  </div>
                  <div className="hero-focus">
                    <p className="hero-focus-title">Development focus</p>
                    <ul className="hero-specialties" aria-label="Web development skills">
                      <li>Responsive design</li>
                      <li>HTML &amp; CSS</li>
                      <li>JavaScript</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

        <section id="about" className="about-section section-shell">
          <div className="section-heading">
            <p className="section-kicker">About me</p>
            <h2>Learning by building. <span>Growing with purpose.</span></h2>
          </div>
          <div className="about-content">
            <div className="about-primary">
              <p className="about-lead">I'm a web developer focused on building clean, responsive websites that are easy to navigate and use.</p>
              <p className="about-summary">I work with HTML, CSS, and JavaScript, and keep improving through practical projects and hands-on learning.</p>
            </div>
            <div className="about-details">
              <div className="about-strengths">
                <h3>Professional strengths</h3>
                <ul>
                  {strengths.map(strength => <li key={strength}>{strength}</li>)}
                </ul>
              </div>
              <div className="career-interest">
                <span className="section-kicker">Career interests</span>
                <p>I'm open to freelance website projects and junior front-end opportunities where I can contribute, learn, and grow through real work.</p>
              </div>
              <a className="inline-link" href="resume.pdf" target="_blank" rel="noopener noreferrer">View my resume <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section id="experience" className="experience-section section-shell">
          <div className="section-heading">
            <p className="section-kicker">Experience</p>
            <h2>Web operations &amp; digital marketing <span>at Ziathlon.</span></h2>
          </div>
          <article className="experience-card">
            <div className="experience-marker" aria-hidden="true"></div>
            <div className="experience-main">
              <div className="experience-heading">
                <div>
                  <p className="experience-company">Ziathlon</p>
                  <h3>Web Executive &amp; Digital Marketing</h3>
                </div>
                <span className="experience-status"><span></span> Current role</span>
              </div>
              <p className="experience-summary">I manage Ziathlon's social media presence and help create websites for the company's different needs.</p>
              <h4 className="experience-subheading">Key responsibilities</h4>
              <ul className="experience-responsibilities">
                <li>Manage the company's social media accounts across platforms and maintain its online presence.</li>
                <li>Handle regular social media updates and content publishing to keep company channels active.</li>
                <li>Help create and develop websites for the company's different needs.</li>
                <li>Support the creation and refinement of pages across the company's websites.</li>
              </ul>
              <h4 className="experience-subheading skills-subheading">Professional skills</h4>
              <ul className="experience-skills" aria-label="Professional skills used in this role">
                <li>Website creation and development support</li>
                <li>Digital marketing</li>
                <li>Multi-platform social media management</li>
              </ul>
            </div>
          </article>
        </section>

        </div>
      </section>

      <div className="portfolio-panel portfolio-right">
        <div className="panel-main">
        <section id="skills" className="skills-section section-shell">
          <div className="section-heading">
            <p className="section-kicker">What I do</p>
            <h2>My services <span>&amp; skills.</span></h2>
          </div>
          <div className="skills-content">
            <p className="section-description">Technologies and tools I have learned, practiced, and continue to develop.</p>
            <div className="skill-groups">
              {skillGroups.map(group => (
                <div className="skill-group" key={group.category}>
                  <h3>{group.category}</h3>
                  <ul>
                    {group.skills.map(skill => <li key={skill}>{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="certificates" className="projects-section section-shell certificates-section">
          <div className="section-heading">
            <p className="section-kicker">Certificates</p>
            <h2>Training completed <span>with purpose.</span></h2>
          </div>
          <div className="certificates-content">
            <article className="certificate-card">
              <div className="certificate-card-heading">
                <div>
                  <p className="certificate-status">Completed</p>
                  <h3>Java Full Stack Development</h3>
                </div>
                <span className="certificate-badge" aria-hidden="true">Java</span>
              </div>
              <p className="certificate-description">Completed the Java Full Stack Development training program at TAP Academy.</p>
              <p className="certificate-issuer"><strong>Training provider:</strong> TAP Academy</p>
              <a
                className="certificate-link"
                href="https://lnkd.in/p/dZm-kdbe"
                target="_blank"
                rel="noopener noreferrer"
              >
                View certificate on LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </article>
            <article className="certificate-card">
              <div className="certificate-card-heading">
                <div>
                  <p className="certificate-status">Completed</p>
                  <h3>Debt Recovery Agent (DRA) Certification – IIBF</h3>
                </div>
                <span className="certificate-badge" aria-hidden="true">DRA</span>
              </div>
              <p className="certificate-description">Completed certification from the Indian Institute of Banking &amp; Finance (IIBF).</p>
              <p className="certificate-issuer"><strong>Issued organization:</strong> Indian Institute of Banking &amp; Finance (IIBF)</p>
              <h4>Key skills</h4>
              <ul>
                <li>Debt Recovery Fundamentals</li>
                <li>Banking and Financial Services</li>
                <li>Customer Communication</li>
                <li>Loan Collection Procedures</li>
                <li>Customer Relationship Management</li>
                <li>Professional Communication and Negotiation</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="projects" className="projects-section section-shell">
          <div className="section-heading">
            <p className="section-kicker">Featured project</p>
            <h2>A freelance website <span>built with purpose.</span></h2>
          </div>
          <div className="projects-content">
            <p className="section-description">A responsive portfolio and services website for Webora Technologies, designed to make its offerings, workflow, and contact path easy to explore.</p>
            <div className="projects-grid">
              {projects.map(project => (
                <div key={project.id} className="project-card">
                  <div className="project-card-top">
                    <span className="project-number">0{project.id}</span>
                    <span className="project-open" aria-hidden="true">↗</span>
                  </div>
                  <div>
                    <p className="project-type">{project.type}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                  </div>
                  <a href={project.url} className="project-link" target="_blank" rel="noopener noreferrer">
                    View project <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section section-shell">
          <div className="contact-top">
            <p className="section-kicker">Get in touch</p>
            <h2>Have something in mind?<br /><span>Let's make it happen.</span></h2>
            <p className="contact-intro">Open to freelance website projects and early-career web development opportunities. Tell me what you're planning.</p>
            <a className="contact-email" href="mailto:anishjogi10@gmail.com">anishjogi10@gmail.com <span aria-hidden="true">↗</span></a>
          </div>
          <div className="contact-details">
            {contactInfo.map(info => (
              info.link
                ? (
                  <a key={info.label} href={info.link} className="contact-card">
                    <span className="contact-icon">{info.icon}</span>
                    <span className="contact-label">{info.label}</span>
                    <span className="contact-value">{info.value}</span>
                  </a>
                )
                : (
                  <div key={info.label} className="contact-card">
                    <span className="contact-icon">{info.icon}</span>
                    <span className="contact-label">{info.label}</span>
                    <span className="contact-value">{info.value}</span>
                  </div>
                )
            ))}
          </div>
          <div className="social-section">
            <h3>Find me online</h3>
            <div className="social-links">
              {socialLinks.map(social => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="social-card">
                  <span className="social-icon">{social.icon}</span>
                  <span className="social-name">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        </div>

        <footer className="footer">
          <a className="footer-brand" href="#home" onClick={event => navigateToSection(event, 'home')}>AK<span>.</span></a>
          <p>Designed &amp; built by Anish Kumar M</p>
          <a href="#home" className="back-to-top" onClick={event => navigateToSection(event, 'home')}>Back to top ↑</a>
        </footer>
      </div>
    </main>
      </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Portfolio />);