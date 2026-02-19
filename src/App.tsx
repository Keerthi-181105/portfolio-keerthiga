import emailjs from '@emailjs/browser';
import { Award, Briefcase, ChevronUp, Download, Github, GraduationCap, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import './App.css';

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'service_57s90rm';
const EMAILJS_TEMPLATE_ID = 'template_tv9ad9b';
const EMAILJS_PUBLIC_KEY = 'IQckJ1zFnz44O4inL';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  // Scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Navbar scroll effect + back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (error) {
      console.error('EmailJS error:', error);
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="portfolio">
      {/* Animated Background */}
      <div className="bg-animated" aria-hidden="true">
        {/* Floating Gradient Orbs */}
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
        <div className="bg-orb bg-orb-4"></div>
        <div className="bg-orb bg-orb-5"></div>

        {/* Spinning Lines */}
        <div className="spin-line spin-line-1"></div>
        <div className="spin-line spin-line-2"></div>
        <div className="spin-line spin-line-3"></div>

        {/* Particle Dots */}
        <div className="bg-particles">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="particle-dot"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${3 + Math.random() * 5}s`,
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
              }}
            />
          ))}
        </div>

        {/* Aurora Gradient */}
        <div className="bg-aurora"></div>

        {/* Subtle Grid */}
        <div className="bg-grid"></div>
      </div>

      {/* Navigation */}
      <nav className={`navbar${navScrolled ? ' scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">Keerthiga C</div>
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </div>
          <button
            className={`mobile-menu-btn${mobileMenuOpen ? ' active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu${mobileMenuOpen ? ' open' : ''}`}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMobileMenu}>
            {item.label}
          </a>
        ))}
      </div>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Keerthiga C</span>
            </h1>
            <h2 className="hero-subtitle">Full Stack Developer | UI/UX Designer</h2>
            <div className="hero-location">
              <MapPin size={18} />
              <span>Chennai, Tamil Nadu, India</span>
            </div>
            <p className="hero-description">
              Building scalable and user-centric web applications with modern technologies
            </p>
            <div className="hero-buttons">
              <a href="https://github.com/Keerthi-181105" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Github size={20} />
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/keerthiga-c-a998372b2/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={20} />
                Contact Me
              </a>
              <a href="/Keerthiga_C_Resume.png" download="Keerthiga_C_Resume.png" className="btn btn-outline">
                <Download size={20} />
                Resume
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-avatar">
              <div className="avatar-circle">
                <img src="/profile.jpg" alt="Keerthiga C" className="avatar-photo" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title reveal">About Me</h2>
          <div className="about-content reveal reveal-delay-1">
            <div className="about-card">
              <p>
                I am a <strong>Full Stack Developer</strong> with experience in UI/UX design and backend technologies, 
                focused on building scalable and user-centric web applications.
              </p>
              <p>
                I have foundational knowledge of <strong>Machine Learning</strong> and enjoy building data-driven solutions.
              </p>
              <p>
                I am dedicated, adaptable, and eager to learn emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section section-alt">
        <div className="container">
          <h2 className="section-title reveal">Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-card reveal reveal-delay-1">
              <h3>Languages</h3>
              <div className="skill-tags">
                <span className="skill-tag">Java</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">C</span>
                <span className="skill-tag">Rust</span>
                <span className="skill-tag">SQL</span>
                <span className="skill-tag">HTML</span>
                <span className="skill-tag">CSS</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">TypeScript</span>
              </div>
            </div>
            <div className="skill-card reveal reveal-delay-2">
              <h3>Frameworks & Libraries</h3>
              <div className="skill-tags">
                <span className="skill-tag">React.js</span>
                <span className="skill-tag">Angular</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">MongoDB</span>
                <span className="skill-tag">NumPy</span>
                <span className="skill-tag">Pandas</span>
                <span className="skill-tag">Matplotlib</span>
              </div>
            </div>
            <div className="skill-card reveal reveal-delay-3">
              <h3>Development Tools</h3>
              <div className="skill-tags">
                <span className="skill-tag">VS Code</span>
                <span className="skill-tag">Figma</span>
                <span className="skill-tag">Jupyter Notebook</span>
                <span className="skill-tag">Git</span>
                <span className="skill-tag">GitHub</span>
                <span className="skill-tag">Google Colab</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <h2 className="section-title reveal">Experience</h2>
          <div className="timeline">
            <div className="timeline-item reveal reveal-delay-1">
              <div className="timeline-icon">
                <Briefcase size={22} />
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Tech Intern</h3>
                  <span className="timeline-date">Oct 2025 – Jan 2026</span>
                </div>
                <h4>Techcora Corporate Pvt Ltd</h4>
                <ul>
                  <li>Worked on full-stack development using React (frontend), Rust (backend), and Neon DB</li>
                  <li>Implemented RBAC authentication and DRY principles</li>
                  <li>Improved system reliability and optimized fleet report dashboards</li>
                </ul>
              </div>
            </div>

            <div className="timeline-item reveal reveal-delay-2">
              <div className="timeline-icon">
                <Briefcase size={22} />
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>UI/UX Intern</h3>
                  <span className="timeline-date">May 2025 – Jun 2025</span>
                </div>
                <h4>Codsoft</h4>
                <ul>
                  <li>Designed UI screens for a food delivery app including email and login pages</li>
                </ul>
              </div>
            </div>

            <div className="timeline-item reveal reveal-delay-3">
              <div className="timeline-icon">
                <Briefcase size={22} />
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Engineering Intern</h3>
                  <span className="timeline-date">Jan 2025 – Feb 2025</span>
                </div>
                <h4>Mahle</h4>
                <ul>
                  <li>Learned material selection, thermal management, and precision engineering for piston design</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section section-alt">
        <div className="container">
          <h2 className="section-title reveal">Projects</h2>
          <div className="projects-grid">
            <div className="project-card reveal reveal-delay-1">
              <div className="project-header">
                <h3>Smart Campus Event Management System</h3>
                <span className="project-date">Sep 2025</span>
              </div>
              <p className="project-description">
                Full-stack app using React, TypeScript, Node.js, Express, PostgreSQL
              </p>
              <ul className="project-features">
                <li>Implemented CRUD with Prisma ORM</li>
                <li>Added JWT authentication and role-based access control</li>
              </ul>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">TypeScript</span>
                <span className="tech-badge">Node.js</span>
                <span className="tech-badge">PostgreSQL</span>
              </div>
              <a href="https://github.com/Keerthi-181105/-Smart-Campus-Event-Management-System-website-Techcora-" target="_blank" rel="noopener noreferrer" className="btn btn-outline project-link">
                <Github size={18} />
                View Code
              </a>
            </div>

            <div className="project-card reveal reveal-delay-2">
              <div className="project-header">
                <h3>Savesmart</h3>
                <span className="project-date">Aug 2025</span>
              </div>
              <p className="project-description">
                Developed a responsive web app using HTML, CSS, JavaScript
              </p>
              <ul className="project-features">
                <li>Organized and displayed bank-wise schemes with intuitive UI</li>
              </ul>
              <div className="project-tech">
                <span className="tech-badge">HTML</span>
                <span className="tech-badge">CSS</span>
                <span className="tech-badge">JavaScript</span>
              </div>
              <a href="https://github.com/Keerthi-181105/SaveSmart" target="_blank" rel="noopener noreferrer" className="btn btn-outline project-link">
                <Github size={18} />
                View Code
              </a>
            </div>

            <div className="project-card reveal reveal-delay-3">
              <div className="project-header">
                <h3>E-commerce Website</h3>
                <span className="project-date">Jun 2025 – Jul 2025</span>
              </div>
              <p className="project-description">
                Built a responsive Adidas product website using React
              </p>
              <ul className="project-features">
                <li>Focused on product listing and user-friendly navigation</li>
              </ul>
              <div className="project-tech">
                <span className="tech-badge">React</span>
                <span className="tech-badge">CSS</span>
              </div>
              <a href="https://github.com/Keerthi-181105/website.react" target="_blank" rel="noopener noreferrer" className="btn btn-outline project-link">
                <Github size={18} />
                View Code
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section">
        <div className="container">
          <h2 className="section-title reveal">Education</h2>
          <div className="education-grid">
            <div className="education-card reveal reveal-delay-1">
              <div className="education-icon">
                <GraduationCap size={28} />
              </div>
              <h3>B.Tech</h3>
              <h4>Rajalakshmi Institute of Technology, Chennai</h4>
              <p className="education-date">2023 – 2027</p>
              <p className="education-grade">CGPA: 8.2</p>
            </div>

            <div className="education-card reveal reveal-delay-2">
              <div className="education-icon">
                <GraduationCap size={28} />
              </div>
              <h3>Higher Secondary</h3>
              <h4>Sowdambika, Thuraiyur</h4>
              <p className="education-date">2021 – 2023</p>
              <p className="education-grade">Percentage: 90.33%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section section-alt">
        <div className="container">
          <h2 className="section-title reveal">Certifications</h2>
          <div className="certifications-grid">
            <div className="cert-card reveal reveal-delay-1">
              <Award size={24} className="cert-icon" />
              <h3>React Bootcamp</h3>
            </div>
            <div className="cert-card reveal reveal-delay-2">
              <Award size={24} className="cert-icon" />
              <h3>Artificial Intelligence</h3>
            </div>
            <div className="cert-card reveal reveal-delay-3">
              <Award size={24} className="cert-icon" />
              <h3>Machine Learning</h3>
            </div>
            <div className="cert-card reveal reveal-delay-4">
              <Award size={24} className="cert-icon" />
              <h3>LottieFiles (Figma)</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title reveal">Get In Touch</h2>
          <div className="contact-content reveal reveal-delay-1">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <div className="contact-item">
                <Mail size={20} />
                <a href="mailto:keerthigac18@gmail.com">keerthigac18@gmail.com</a>
              </div>
              <div className="contact-item">
                <Phone size={20} />
                <a href="tel:+917904083404">+91 7904083404</a>
              </div>
              <div className="contact-item">
                <MapPin size={20} />
                <span>Chennai, Tamil Nadu, India</span>
              </div>
              <div className="social-links">
                <a href="https://github.com/Keerthi-181105" target="_blank" rel="noopener noreferrer" className="social-link">
                  <Github size={22} />
                </a>
                <a href="https://www.linkedin.com/in/keerthiga-c-a998372b2/" target="_blank" rel="noopener noreferrer" className="social-link">
                  <Linkedin size={22} />
                </a>
              </div>
            </div>

            <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
              <h3>Send a Message</h3>
              <div className="form-group">
                <input
                  type="text"
                  name="from_name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="from_email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              {/* Hidden field for recipient email */}
              <input type="hidden" name="to_email" value="keerthigac18@gmail.com" />
              <button 
                type="submit" 
                className="btn btn-primary btn-full"
                disabled={formStatus === 'sending'}
              >
                <Send size={20} />
                {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {formStatus === 'success' && (
                <div className="form-status success">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}
              {formStatus === 'error' && (
                <div className="form-status error">
                  ✕ Failed to send message. Please email me directly at keerthigac18@gmail.com
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Back to Top Button */}
      <button
        className={`back-to-top${showBackToTop ? ' visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ChevronUp size={24} />
      </button>
    </div>
  );
}

export default App;
