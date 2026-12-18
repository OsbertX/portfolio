"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X
} from "lucide-react";
import { projects, skillGroups, type Project } from "@/data/projects";

const github = "https://github.com/OsbertX";
const linkedin = "https://www.linkedin.com/in/%F0%9D%90%8E%F0%9D%90%AC%F0%9D%90%9B%F0%9D%90%9E%F0%9D%90%AB%F0%9D%90%AD-%F0%9D%90%80%F0%9D%90%A0%F0%9D%90%B2%F0%9D%90%9E%F0%9D%90%A6%F0%9D%90%9A%F0%9D%90%A7%F0%9D%90%A0-%F0%9D%90%89%F0%9D%90%AB-b0b47835a";

const filters = ["All", "Software", "AI & Data", "Academic"];

function projectMatches(project: Project, filter: string) {
  if (filter === "All") return true;
  if (filter === "Software") return /software|digital|proptech|distributed/i.test(project.category);
  if (filter === "AI & Data") return /artificial intelligence|data/i.test(project.category);
  return /academic/i.test(project.category);
}

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const visibleProjects = useMemo(
    () => projects.filter((project) => projectMatches(project, filter)),
    [filter]
  );

  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#journey"],
    ["Contact", "#contact"]
  ];

  return (
    <main className={light ? "site light" : "site"}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="OsbertX home">
          <span className="brand-mark">O<span>.</span></span>
          <span>OSBERT<span className="muted">X</span></span>
        </a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="top-actions">
          <button className="icon-button" onClick={() => setLight(!light)} aria-label="Toggle color theme">
            {light ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a className="button button-small button-outline desktop-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIP & CAREER OPPORTUNITIES</div>
          <p className="hero-pretitle">Hello, I&apos;m</p>
          <h1>Osbert Agyemang <span>Jr.</span></h1>
          <h2>Software Developer <span className="accent">·</span> Full-Stack Developer</h2>
          <p className="hero-description">
            I&apos;m a final-year Computer Science student at the University of Cape Coast,
            building practical digital solutions through software development and hands-on IT experience.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
            <a className="button button-outline" href="#contact">Get in touch <Mail size={16} /></a>
          </div>
          <div className="social-row">
            <a href={github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={linkedin} target="_blank" rel="noreferrer"><ArrowUpRight size={17} /> LinkedIn</a>
            <a href="mailto:osbertaygemang@gmail.com"><Mail size={17} /> Email</a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
        >
          <div className="portrait-frame">
            <Image className="profile-photo" src="/images/osbert-profile.webp" alt="Osbert Agyemang" fill priority sizes="(max-width: 680px) 250px, 310px" />
            <div className="portrait-shade" />
            <div className="portrait-caption"><span className="status-dot" /><span>OSBERT AGYEMANG · SOFTWARE DEVELOPER</span></div>
          </div>
          <div className="float-chip chip-top"><Code2 size={15} /> Software</div>
          <div className="float-chip chip-right"><Sparkles size={15} /> AI & Innovation</div>
          <div className="float-chip chip-bottom"><BriefcaseBusiness size={15} /> Digital solutions</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap proof-strip" aria-label="Portfolio highlights">
        <div><strong>2027</strong><span>Expected graduation</span></div>
        <div><strong>3+</strong><span>Google AI credentials</span></div>
        <div><strong>7</strong><span>Projects & explorations</span></div>
        <div><strong>Ghana</strong><span>Based in Cape Coast</span></div>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="section-heading">
          <span className="section-kicker">01 / ABOUT</span>
          <h2>Building with purpose.<br /><span className="gradient-text">Learning without limits.</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <p className="lead">
              I&apos;m Osbert, a final-year Computer Science student at the University
              of Cape Coast with an interest in building practical, user-focused software.
            </p>
            <p>
              My work and learning span full-stack development, databases, digital
              product creation, and IT operations. I use practical projects to
              strengthen my programming and problem-solving skills.
            </p>
            <p>
              I have also gained hands-on experience supporting users and institutional
              information systems during an IT Support internship with the University
              of Cape Coast&apos;s MIS unit.
            </p>
            <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={16} /></a>
          </div>
          <div className="about-note">
            <div className="note-icon"><Sparkles size={20} /></div>
            <span className="section-kicker">MY APPROACH</span>
            <h3>Technology should solve meaningful problems.</h3>
            <p>I value curiosity, consistency, collaboration, and thoughtful engineering over technology for its own sake.</p>
            <div className="note-bottom"><span>BASED IN</span><strong>Ghana 🇬🇭</strong></div>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <div className="section-heading">
          <span className="section-kicker">02 / CAPABILITIES</span>
          <h2>Tools I use to <span className="gradient-text">bring ideas to life.</span></h2>
          <p className="section-intro">A practical toolkit across application development, databases, and IT support.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <span className="skill-index">0{index + 1}</span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
            </motion.article>
          ))}
        </div>
        <p className="fine-print">Skills shown represent areas of experience and active learning; proficiency varies by technology.</p>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <div className="section-heading project-heading">
          <div>
            <span className="section-kicker">03 / SELECTED WORK</span>
            <h2>Projects & <span className="gradient-text">experiments.</span></h2>
            <p className="section-intro">A selection of academic work, active builds, and ideas I&apos;m exploring.</p>
          </div>
          <a className="text-link all-work" href={github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={16} /></a>
        </div>
        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <motion.article className="project-card" key={project.number} layout initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <div className="project-top"><span className="project-number">{project.number} / {String(projects.length).padStart(2, "0")}</span><span className="project-status"><i />{project.status}</span></div>
              <div className="project-art"><div className="art-orbit" /><div className="art-symbol">{project.number === "01" ? "⌂" : project.number === "02" ? "↔" : project.number === "03" ? "◈" : project.number === "04" ? "✳" : "{ }"}</div><span className="art-label">OSBERTX / PROJECT {project.number}</span></div>
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list project-tags">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
              {project.href ? <a className="project-link" href={project.href} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16} /></a> : <span className="project-link muted-link">Project details coming as work progresses</span>}
            </motion.article>
          ))}
        </div>
        <p className="fine-print">Project statuses are shown transparently. Planned concepts are not represented as completed applications.</p>
      </section>

      <section className="section-wrap journey-section" id="journey">
        <div className="section-heading">
          <span className="section-kicker">04 / THE JOURNEY</span>
          <h2>Learning, building, <span className="gradient-text">evolving.</span></h2>
        </div>
        <div className="journey-card">
          <div className="journey-marker"><span /></div>
          <div>
            <span className="section-kicker">EDUCATION</span>
            <h3>BSc Computer Science</h3>
            <p className="journey-meta">University of Cape Coast · Expected graduation 2027</p>
            <p>Final-year student building a foundation in programming, software engineering, databases, and practical problem-solving.</p>
          </div>
          <div className="journey-badge">CURRENT</div>
        </div>
        <div className="journey-card">
          <div className="journey-marker"><span /></div>
          <div>
            <span className="section-kicker">PROFESSIONAL EXPERIENCE</span>
            <h3>IT Support Intern — MIS</h3>
            <p className="journey-meta">University of Cape Coast · Cape Coast, Ghana · 2026</p>
            <p>Supported hardware and software troubleshooting, system installation and configuration, routine maintenance, user assistance, and day-to-day institutional IT operations.</p>
          </div>
          <div className="journey-badge">2026</div>
        </div>
        <div className="journey-card">
          <div className="journey-marker"><span /></div>
          <div>
            <span className="section-kicker">CERTIFICATIONS</span>
            <h3>Google AI credentials</h3>
            <p><a href="https://www.coursera.org/account/accomplishments/specialization/OX8UZWCEI0T5" target="_blank" rel="noreferrer">Google AI Essentials Specialization</a> · <a href="https://www.coursera.org/account/accomplishments/specialization/P8152NMSPJXS" target="_blank" rel="noreferrer">Google AI Professional Certificate</a> · <a href="https://www.coursera.org/account/accomplishments/specialization/RJQGU9IOMHHQ" target="_blank" rel="noreferrer">Google Prompting Essentials Specialization</a></p>
          </div>
          <div className="journey-badge">COMPLETED</div>
        </div>
        <div className="journey-card">
          <div className="journey-marker"><span /></div>
          <div>
            <span className="section-kicker">CURRENT FOCUS</span>
            <h3>Practical software engineering</h3>
            <p>Building projects, strengthening programming fundamentals, exploring AI, and developing the habits needed to contribute effectively to engineering teams.</p>
          </div>
          <div className="journey-badge">IN PROGRESS</div>
        </div>
        
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-panel">
          <div className="contact-glow" />
          <span className="section-kicker">05 / GET IN TOUCH</span>
          <h2>Have an opportunity<br />or an idea to <span className="gradient-text">build?</span></h2>
          <p>I&apos;m interested in software development internships, entry-level opportunities, meaningful collaborations, and projects that create practical impact.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:osbertaygemang@gmail.com?subject=Portfolio%20enquiry"><Mail size={17} /> Email me</a>
            <a className="button button-outline" href={github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          </div>
          <a className="email-line" href="mailto:osbertaygemang@gmail.com">osbertaygemang@gmail.com <ArrowUpRight size={15} /></a>
          <p className="email-line"><a href="tel:+233558256841">+233 55 825 6841</a> · <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">O<span>.</span></span><span>OSBERT<span className="muted">X</span></span></a>
        <p>Designed & built with curiosity by Osbert Agyemang Jr.</p>
        <span className="copyright">© {new Date().getFullYear()} OSBERTX</span>
      </footer>
    </main>
  );
}
