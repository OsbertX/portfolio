export type ProjectStatus = "In development" | "Research / planning" | "Academic work";

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  href?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "SpotlessRent",
    category: "Digital Solutions · PropTech",
    description:
      "A Ghana-focused rental marketplace concept designed to connect renters directly with verified landlords, improve property discovery, and reduce rental fraud.",
    technologies: ["React Native", "Node.js", "PostgreSQL", "PostGIS", "Python"],
    status: "In development",
    featured: true
  },
  {
    number: "02",
    title: "Offline-First Computing System",
    category: "Software Engineering · Distributed Systems",
    description:
      "An offline-first system concept focused on reliable local data access, background synchronization, conflict handling, and recovery across unstable networks.",
    technologies: ["TypeScript", "Node.js", "Databases", "Synchronization"],
    status: "Research / planning",
    featured: true
  },
  {
    number: "03",
    title: "Synthetic Dataset Generator",
    category: "Artificial Intelligence · Data Engineering",
    description:
      "A proposed tool for generating useful synthetic datasets to support machine-learning experimentation in low-resource environments.",
    technologies: ["Python", "Machine Learning", "Data Engineering"],
    status: "Research / planning",
    featured: true
  },
  {
    number: "04",
    title: "Virtual AI Humanoid Agent",
    category: "Artificial Intelligence",
    description:
      "An AI-focused project exploring an interactive virtual agent and the software systems needed to support intelligent digital interaction.",
    technologies: ["Python", "Artificial Intelligence", "Software Engineering"],
    status: "Research / planning",
    featured: true
  },
  {
    number: "05",
    title: "Compiler Development",
    category: "Academic Work · Programming Languages",
    description:
      "Collaborative compiler engineering work involving syntax analysis, semantic analysis, symbol tables, code generation, and optimization.",
    technologies: ["Java", "Compiler Design", "Testing", "Optimization"],
    status: "Academic work",
    featured: true,
    href: "https://github.com/hay11-ux/COMPILERS_GROUP_ELEVEN-100-110"
  }
];

export const skillGroups = [
  {
    title: "Software development",
    description: "Building maintainable applications and practical digital products.",
    skills: ["Java", "JavaScript", "TypeScript", "React", "Node.js"]
  },
  {
    title: "AI & data",
    description: "Exploring intelligent systems and data-driven solutions.",
    skills: ["Python", "Machine Learning", "Data Processing", "AI Concepts"]
  },
  {
    title: "Databases & systems",
    description: "Working with application data, system design, and reliability.",
    skills: ["PostgreSQL", "SQL", "PostGIS", "REST APIs", "Git"]
  },
  {
    title: "Tools & workflow",
    description: "Collaborative development and modern engineering practices.",
    skills: ["GitHub", "VS Code", "Testing", "Technical Documentation"]
  }
];
