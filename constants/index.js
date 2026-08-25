const menuItems = [
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Skills",
    href: "#skills",
  },
  {
    label: "Projects",
    href: "#projects",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

const socialItems = [
  {
    label: "Linkedin",
    href: "#linkedin",
  },
  {
    label: "Github",
    href: "#github",
  },
];

const skills = [
  {
    id: 1,
    title: "Frontend",
    image: "/images/frontend.png",
    description:
      "Building responsive, interactive user interfaces with modern JavaScript frameworks and cutting-edge CSS techniques for exceptional user experiences.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: 2,
    title: "Backend",
    image: "/images/backend.png",
    description:
      "Architecting scalable server-side applications, RESTfull APIs, and database systems that power modern web applications with security and performance.",
    technologies: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "Go",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    id: 3,
    title: "Tools",
    image: "/images/tools.png",
    description:
      "Leveraging professional development tools, design software, and DevOps practices to streamline workflows and deliver high-quality solutions.",
    technologies: [
      "Git",
      "GitHub",
      "Docker",
      "Redis",
      "jQuery",
      "Sass",
      "Jest",
    ],
  },
];

export { menuItems, skills, socialItems };
