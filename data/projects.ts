export type ProjectStatus =
  | "In development"
  | "Research / planning"
  | "Academic work"
  | "Maintained project";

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
      "A Ghana-focused rental marketplace connecting prospective tenants with landlords and authorized representatives. The repository includes a React Native mobile starter, TypeScript API, PostgreSQL/PostGIS data layer, and a Python AI service for advisory fraud screening.",
    technologies: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "PostGIS", "Python"],
    status: "In development",
    featured: true,
    href: "https://github.com/OsbertX/spotless-rent"
  },
  {
    number: "02",
    title: "SPOTLESS SUPPORT",
    category: "Digital Solutions · Web Development",
    description:
      "A lightweight responsive website for a Ghana-focused digital services brand, bringing its data, digital support, and subscription-service identity together.",
    technologies: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    status: "Maintained project",
    featured: true,
    href: "https://github.com/OsbertX/spotless-support"
  },
  {
    number: "03",
    title: "Compiler Development",
    category: "Academic Work · Programming Languages",
    description:
      "Collaborative compiler engineering work covering symbol-table and semantic-exception handling, C code-generation integration, and constant-propagation optimization.",
    technologies: ["Java", "Compiler Design", "Semantic Analysis", "Code Generation", "Testing"],
    status: "Academic work",
    featured: true,
    href: "https://github.com/hay11-ux/COMPILERS_GROUP_ELEVEN-100-110"
  },
  {
    number: "04",
    title: "SPOTLESS DATA",
    category: "Digital Solutions · E-commerce",
    description:
      "A digital platform in development for mobile data bundle sales, including data-package presentation and customer transaction workflows.",
    technologies: ["JavaScript", "Web Development", "Digital Commerce"],
    status: "In development",
    featured: true
  },
  {
    number: "05",
    title: "Offline-First Computing System",
    category: "Software Engineering · Distributed Systems",
    description:
      "A research project concept exploring local data access, background synchronization, conflict resolution, and recovery across unreliable network connections.",
    technologies: ["Distributed Systems", "Data Synchronization", "Conflict Resolution"],
    status: "Research / planning",
    featured: true
  },
  {
    number: "06",
    title: "Synthetic Dataset Generator",
    category: "Artificial Intelligence · Data Engineering",
    description:
      "A proposed tool for generating synthetic datasets to support machine-learning experimentation in low-resource environments.",
    technologies: ["Python", "Machine Learning", "Data Engineering"],
    status: "Research / planning",
    featured: true
  },
  {
    number: "07",
    title: "Virtual AI Humanoid Agent",
    category: "Artificial Intelligence",
    description:
      "An AI-focused project concept exploring an interactive virtual agent and the software systems needed to support intelligent digital interaction.",
    technologies: ["Python", "Artificial Intelligence", "Software Engineering"],
    status: "Research / planning",
    featured: true
  }
];

export const skillGroups = [
  {
    title: "Programming & web development",
    description: "Programming fundamentals, frontend development, and practical web application engineering.",
    skills: ["Python", "JavaScript", "PHP", "C/C++", "React", "Node.js", "Express.js"]
  },
  {
    title: "AI & data",
    description: "Exploring intelligent systems, applied AI services, and data-driven solutions.",
    skills: ["Python", "AI Concepts", "Machine Learning", "Data Processing"]
  },
  {
    title: "Databases & IT systems",
    description: "Relational data, geospatial information, APIs, and practical technical support.",
    skills: ["MySQL", "PostgreSQL", "PostGIS", "SQL", "REST APIs"]
  },
  {
    title: "Tools & IT support",
    description: "Collaborative development tools, deployment platforms, and end-user technical support.",
    skills: ["Git", "GitHub", "Vercel", "Render", "Troubleshooting", "System maintenance"]
  }
];
