export const profile = {
  name: "Yuvraj Yadav",
  role: "AI + Full-Stack Developer",
  headline:
    "AI + Full-Stack Developer | MERN Stack | Java | Generative AI | AI Agents",

  tagline:
    "I build intelligent full-stack web applications using React, Next.js, Node.js, Express.js and MongoDB. I specialize in AI integration, Generative AI, RAG, and AI Agents. My projects include an AI-powered EV Charging Station Management System and an AI Short Video Ads Generator.",

  languages: ["Java", "JavaScript", "TypeScript", "SQL"],

  frontend: [
    "React.js",
    "Next.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
  ],

  backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "Socket.IO",
  ],

  database: [
    "MongoDB",
    "PostgreSQL",
  ],

  aiTechnologies: [
    "Generative AI",
    "AI Agents",
    "Multi-Agent Systems",
    "LangChain.js",
    "LangGraph.js",
    "RAG",
    "MCP",
    "OpenAI API",
    "Gemini API",
    "Prompt Engineering",
    "Tool Calling",
  ],

  location: "Indore, Madhya Pradesh, India",
  email: "yuvrajyadav98034@gmail.com",
  phone: "+91 6264012755",
  github: "https://github.com/YuvrajYadav98",
  linkedin: "https://www.linkedin.com/in/yuvraj-yadav-563797348",
  resume: "/Yuvraj-Yadav.pdf",

  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"),
};

profile.gmail =
  "https://mail.google.com/mail/?view=cm&fs=1&to=" + profile.email;

export const roles = [
  "AI + Full-Stack Developer",
  "MERN Stack Developer",
  "AI Integration Developer",
  "Full-Stack Developer",
  "B.Tech CSE Student",
];

export const heroCode = `const yuvraj = {
  role: 'AI + Full-Stack Developer',
  languages: ['Java', 'JavaScript', 'TypeScript', 'SQL'],
  frontend: ['React', 'Next.js', 'Tailwind CSS'],
  backend: ['Node.js', 'Express.js'],
  database: ['MongoDB', 'PostgreSQL'],
  ai: ['LangChain', 'LangGraph', 'RAG', 'MCP'],
  tools: ['Gemini', 'OpenAI', 'Git'],
  projects: [
    'Agentic AI EV Charging Management System',
    'AI Short Video Ads Generator'
  ],
  location: 'Indore, India',
};`;
export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#ai-video", label: "AI Video Ads" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Technologies" },
  { href: "#education", label: "Education" },
];

const githubBase = "https://github.com/YuvrajYadav98";

export const projects = [
  {
    id: "ev",
    title: "EV SmartCharge",
    product: "Agentic AI-Powered EV Charging Station Management System",
    role: "AI + Full-Stack Developer",

    description:
      "An intelligent EV charging platform that enables drivers to discover nearby charging stations, check real-time availability, estimate charging costs and book charging slots with AI assistance.",

    caseStudy:
      "I developed an EV charging management platform using the MERN stack and TypeScript. I integrated Socket.IO for real-time charging simulation and React Leaflet for interactive maps. The AI architecture includes specialized agents for station recommendations, booking assistance, trip planning, charging optimization, maintenance and analytics using LangGraph.js, LangChain.js, RAG and MCP.",

    tags: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "OpenAI API",
      "LangChain.js",
      "LangGraph.js",
      "RAG",
      "MCP",
      "AI Agents",
      "React Leaflet",
      "JWT",
      "Tailwind CSS",
    ],

    categories: [
      "All",
      "AI",
      "Full Stack",
      "MERN",
      "AI Agents",
      "Real-time",
    ],

    cover: "/ev.webp",

    githubUrl:
      `${githubBase}/Agentic-AI-powered-EV-Charging-Station-Management-System`,

    liveUrl: null,
    demo: false,
    featured: true,
  },

  {
    id: "video",
    title: "AI Short Video Ads Generator",
    product: "Generative AI SaaS Platform",
    role: "AI + Full-Stack Developer",

    description:
      "An AI-powered SaaS platform that generates short promotional video advertisements using Gemini API and Google Cloud.",

    caseStudy:
      "I integrated Gemini API for intelligent content generation and Google Cloud for video processing. I implemented authentication, subscription management and role-based access using Clerk. I developed REST APIs, managed PostgreSQL databases and integrated Sentry for error monitoring.",

    tags: [
      "TypeScript",
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Gemini API",
      "Google Cloud",
      "Clerk",
      "Sentry",
      "CI/CD",
    ],

    categories: [
      "All",
      "AI",
      "Full Stack",
      "Generative AI",
      "SaaS",
      "PostgreSQL",
    ],

    cover: "/ai.jpg",
    githubUrl: `${githubBase}/Ai-Video-Ad-Generator`,
    liveUrl: null,
    demo: false,
    featured: true,
  },

  {
    id: "alumni",
    title: "AlumniConnect",
    product: "Alumni Networking Platform",
    role: "Full-Stack Developer",

    description:
      "A digital networking platform designed to connect students and alumni through a centralized web application.",

    caseStudy:
      "I developed a JavaScript-based networking application with separate client and server modules to support connections between students and alumni.",

    tags: [
      "JavaScript",
      "Frontend",
      "Backend",
    ],

    categories: [
      "All",
      "Full Stack",
    ],

    cover: "/alumni.webp",
    githubUrl: `${githubBase}/AlumniConnect`,
    liveUrl: "https://alumni-connect-red.vercel.app",
    demo: true,
    featured: true,
  },

  {
    id: "car-rental",
    title: "Car Rental Booking System",
    product: "Online Car Rental Platform",
    role: "Freelance Full-Stack Developer",

    description:
      "A car rental platform that allows customers to explore available vehicles, calculate rental costs and submit online booking requests.",

    caseStudy:
      "I developed a responsive car rental application with vehicle listings, dynamic rental cost calculations and booking management. I implemented an admin dashboard for booking approvals and integrated Cloudinary for vehicle image management.",

    tags: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Cloudinary",
      "REST APIs",
    ],

    categories: [
      "All",
      "Full Stack",
      "Freelance",
    ],

    cover: "/car-rental.webp",
    githubUrl: `${githubBase}/CarRentalBookingSystem`,
    liveUrl: "https://client-cyan-phi-69.vercel.app",
    demo: true,
    featured: true,
  },

  {
    id: "creator-funding",
    title: "Creator Funding Platform",
    product: "Creator Membership & Funding Platform",
    role: "Full-Stack Developer",

    description:
      "A creator funding platform that enables users to support their favorite creators through online payments and memberships.",

    caseStudy:
      "I developed a full-stack membership platform with Razorpay payment integration, payment signature verification, authentication, protected routes and transaction management.",

    tags: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay",
      "REST APIs",
    ],

    categories: [
      "All",
      "Full Stack",
      "MERN",
      "Payments",
    ],

    cover: "/creator.webp",
    githubUrl: `${githubBase}/CreatorFunding`,
    liveUrl: "https://creator-funding.vercel.app",
    demo: true,
    featured: true,
  },

  {
    id: "photographer",
    title: "Photographer Portfolio",
    product: "Photography Portfolio Website",
    role: "Frontend Developer",

    description:
      "A visually focused photography portfolio website designed to showcase creative photography work.",

    caseStudy:
      "I created a photography portfolio focused on image presentation, visual hierarchy and clean web layouts.",

    tags: [
      "HTML5",
      "CSS3",
      "Frontend",
    ],

    categories: [
      "All",
      "Frontend",
      "Portfolio",
    ],

    cover: "/photographer.webp",
    githubUrl: `${githubBase}/portfolio-photographer`,

    liveUrl:
      "https://portfolio-photographer-rust.vercel.app",

    demo: true,
    featured: false,
  },

  {
    id: "twitter",
    title: "Twitter UI",
    product: "Social Media User Interface",
    role: "Frontend Developer",

    description:
      "A social media interface inspired by Twitter, focused on modern web layouts and content presentation.",

    caseStudy:
      "I developed a frontend interface to practice social media layouts, navigation components and visual hierarchy.",

    tags: [
      "HTML5",
      "CSS3",
      "UI Design",
    ],

    categories: [
      "All",
      "Frontend",
    ],

    cover: "/twitter.webp",
    githubUrl: `${githubBase}/twitterUI`,
    liveUrl: null,
    demo: false,
    featured: false,
  },

  {
    id: "portfolio",
    title: "Developer Portfolio",
    product: "Personal Developer Portfolio",
    role: "Frontend Developer",

    description:
      "A personal portfolio website showcasing my technical skills, development projects, education and professional background.",

    caseStudy:
      "I developed a personal portfolio to present my programming skills, projects and development journey through an interactive web interface.",

    tags: [
      "JavaScript",
      "Frontend",
      "Web Development",
    ],

    categories: [
      "All",
      "Frontend",
      "Portfolio",
    ],

    cover: "/portfolio.webp",
    githubUrl: `${githubBase}/YUVRAJYADAVPORTFOLIO`,
    liveUrl: null,
    demo: false,
    featured: false,
  },
];

export const projectPageFilters = [
  "All",
  "AI",
  "AI Agents",
  "Generative AI",
  "Full Stack",
  "MERN",
  "Frontend",
  "SaaS",
  "Real-time",
  "PostgreSQL",
  "Payments",
  "Freelance",
  "Portfolio",
].map((id) => ({
  id,
  label: id,
}));

export const featuredProjects = projects.filter(
  (project) => project.featured
);

export const experience = [
  {
    company: "EV SmartCharge",
    role: "AI + Full-Stack Developer",
    location: "MERN + TypeScript + Agentic AI",
    period: "Personal Project",
    current: false,

    bullets: [
      "Developed an AI-powered EV Charging Station Management System.",
      "Built REST APIs for vehicles, charging stations, chargers and bookings.",
      "Implemented JWT authentication and role-based access control.",
      "Integrated Socket.IO for real-time charging simulation.",
      "Implemented interactive maps using React Leaflet.",
      "Integrated an AI-powered charging assistant using OpenAI API.",
      "Designed multi-agent workflows using LangGraph.js and LangChain.js.",
      "Designed RAG-based knowledge retrieval and MCP tool integration.",
      "Built intelligent charging station recommendations.",
      "Developed analytics dashboards using React and Recharts.",
    ],
  },

  {
    company: "AI Short Video Ads Generator",
    role: "AI + Full-Stack Developer",
    location: "Generative AI + SaaS",
    period: "Personal Project",
    current: false,

    bullets: [
      "Developed an AI-powered video advertisement generation platform.",
      "Integrated Gemini API for content generation.",
      "Integrated Google Cloud for video processing.",
      "Implemented Clerk authentication and subscription management.",
      "Developed REST APIs using Node.js and Express.js.",
      "Managed PostgreSQL databases using Neon.",
      "Integrated Sentry for application monitoring.",
      "Configured CI/CD workflows using GitHub.",
    ],
  },

  {
    company: "Car Rental Booking System",
    role: "Freelance Full-Stack Developer",
    location: "Full-Stack Web Development",
    period: "Freelance Project",
    current: false,

    bullets: [
      "Developed an online car rental booking application.",
      "Implemented dynamic rental cost calculations.",
      "Built an administrative booking management dashboard.",
      "Integrated Cloudinary for vehicle image management.",
      "Developed frontend and backend application services.",
    ],
  },

  {
    company: "Creator Funding Platform",
    role: "Full-Stack Developer",
    location: "MERN + Razorpay",
    period: "Personal Project",
    current: false,

    bullets: [
      "Developed a creator funding and membership platform.",
      "Integrated Razorpay payment gateway.",
      "Implemented payment signature verification.",
      "Developed authentication and protected routes.",
      "Managed membership and transaction records.",
    ],
  },
];
export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  cgpa: "7.16/10",

  school: "Shri Vaishnav Vidyapeeth Vishwavidyalaya",

  location: "Indore, 2023 – 2027",

  highlights: [
    "Class XII · New Majestry H.S. School, Indore · MP Board · 2023 · 70%",
    "Class X · Shree Tagore Vidhya Mandir, Indore · MP Board · 2021 · 76%",
  ],
};

export const certificates = [
  {
    name: "Programming in Java",
    level: "NPTEL · SWAYAM",
  },
  {
    name: "Frontend Developer (React)",
    level: "HackerRank · 2026",
  },
  {
    name: "Node.js",
    level: "HackerRank · 2026",
  },
];

export const aiTools = [
  {
    name: "Gemini API",
    role: "Generative AI",
    text: "Generates intelligent content and promotional scripts for short video advertisements.",
  },
  {
    name: "OpenAI API",
    role: "AI Charging Assistant",
    text: "Supports conversational station discovery, charging cost estimation and booking assistance.",
  },
  {
    name: "Google Cloud",
    role: "Cloud & Video Processing",
    text: "Supports video generation, processing and deployment for AI-powered applications.",
  },
  {
    name: "LangChain.js",
    role: "LLM Application Development",
    text: "Connects language models with external tools, application services and knowledge sources.",
  },
  {
    name: "LangGraph.js",
    role: "Multi-Agent Orchestration",
    text: "Coordinates specialized AI agents using stateful workflows, conditional routing and approval steps.",
  },
  {
    name: "RAG",
    role: "Knowledge Retrieval",
    text: "Retrieves relevant information from EV charging guides, FAQs, battery care documents and booking policies.",
  },
  {
    name: "MCP",
    role: "Model Context Protocol",
    text: "Provides structured tools for station discovery, vehicle compatibility checks, availability and booking operations.",
  },
  {
    name: "AI Agents",
    role: "Agentic AI",
    text: "Divides complex user requests into specialized tasks such as recommendations, bookings and trip planning.",
  },
  {
    name: "Tool Calling",
    role: "Application Integration",
    text: "Allows language models to request structured operations from backend services.",
  },
  {
    name: "Human-in-the-Loop",
    role: "User Approval",
    text: "Requires explicit user approval before confirming important actions such as charging bookings.",
  },
  {
    name: "Prompt Engineering",
    role: "LLM Instructions",
    text: "Uses structured instructions and application context to guide AI responses.",
  },
  {
    name: "Multi-Provider AI",
    role: "Model Integration",
    text: "Supports a provider architecture designed for OpenAI, Gemini, Groq, OpenRouter and Ollama.",
  },
];

export const aiAgents = [
  {
    name: "Supervisor Agent",
    role: "Workflow Orchestration",
    description:
      "Understands user intent and routes requests to the appropriate specialized agent.",
  },
  {
    name: "Charging Recommendation Agent",
    role: "Intelligent Recommendations",
    description:
      "Recommends charging stations based on distance, price, availability, connector compatibility and charging power.",
  },
  {
    name: "Booking Agent",
    role: "Booking Management",
    description:
      "Checks charging slot availability, prepares bookings and requests user confirmation.",
  },
  {
    name: "EV Trip Planner Agent",
    role: "Route Planning",
    description:
      "Helps users plan EV journeys and identify suitable charging stops along a route.",
  },
  {
    name: "Charging Optimization Agent",
    role: "Charging Efficiency",
    description:
      "Estimates charging duration, energy requirements and charging costs.",
  },
  {
    name: "Maintenance Agent",
    role: "Station Maintenance",
    description:
      "Helps station owners review charger faults, maintenance alerts and operational status.",
  },
  {
    name: "Admin Analytics Agent",
    role: "Business Analytics",
    description:
      "Summarizes station usage, booking activity, charger utilization and revenue data.",
  },
];

export const specializations = [
  [
    "Full Stack",
    "MERN Stack Development",
    "I build full-stack web applications with responsive interfaces, REST APIs, authentication and database integration.",
    [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TypeScript",
    ],
  ],

  [
    "Frontend",
    "Interactive User Interfaces",
    "I develop responsive websites, interactive dashboards, booking workflows and real-time user interfaces.",
    [
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "HTML5",
      "CSS3",
    ],
  ],

  [
    "Backend",
    "Backend & Database Engineering",
    "I develop RESTful APIs, design database models, implement authentication and manage real-time communication.",
    [
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "JWT",
      "Socket.IO",
    ],
  ],

  [
    "Artificial Intelligence",
    "Generative AI & AI Agents",
    "I integrate language models, retrieval systems, AI agents and structured tools into full-stack applications.",
    [
      "OpenAI API",
      "Gemini API",
      "LangChain.js",
      "LangGraph.js",
      "RAG",
      "MCP",
    ],
  ],
].map(([kicker, title, text, tags]) => ({
  kicker,
  title,
  text,
  tags,
}));

export const protocols = specializations.map(
  ({ title, text, tags }, i) => ({
    id: "P.0" + (i + 1),

    icon: ["stack", "window", "globe", "gear"][i],

    title,
    text,
    tech: tags,

    modules: [
      [
        "MERN Stack Applications",
        "Full-Stack Architecture",
        "REST API Integration",
        "Role-Based Access Control",
        "User Management",
        "Payment Integration with Razorpay",
        "Subscription Management",
        "GitHub CI/CD Workflows",
      ],

      [
        "React.js & Next.js Applications",
        "Responsive Web Design",
        "Client-Side Routing",
        "Interactive Maps",
        "Real-Time Booking Interfaces",
        "Data Visualization",
        "Framer Motion Animations",
        "Administration Dashboards",
      ],

      [
        "Node.js & Express.js",
        "RESTful API Development",
        "MongoDB & Mongoose",
        "PostgreSQL & SQL",
        "JWT Authentication",
        "Password Hashing with bcrypt",
        "Socket.IO Communication",
        "Error Monitoring with Sentry",
        "API Testing with Postman",
      ],

      [
        "Generative AI Integration",
        "Large Language Models",
        "Prompt Engineering",
        "Multi-Agent AI Systems",
        "LangChain.js Integration",
        "LangGraph.js Workflows",
        "Retrieval-Augmented Generation",
        "Model Context Protocol",
        "AI Tool Calling",
        "Human-in-the-Loop Approval",
        "Intelligent Recommendations",
        "AI-Powered Video Generation",
      ],
    ][i],

    stats: [
      {
        value: ["MERN", "React", "REST", "GenAI"][i],
        label: "Focus",
      },
      {
        value: ["Clerk", "Next.js", "JWT", "LangGraph"][i],
        label: "Integration",
      },
    ],
  })
);

export const techOrbit = [
  {
    name: "React.js",
    short: "React",
    category: "Frontend Library",
    ring: 0,
    color: "#58c4dc",
    links: ["Next.js", "JavaScript", "TypeScript"],
  },
  {
    name: "JavaScript",
    short: "JS",
    category: "Programming Language",
    ring: 0,
    color: "#f7df1e",
    links: ["React.js", "Node.js", "Next.js"],
  },
  {
    name: "Java",
    short: "Java",
    category: "Programming Language",
    ring: 0,
    color: "#f89820",
    links: ["JavaScript", "PostgreSQL"],
  },
  {
    name: "TypeScript",
    short: "TS",
    category: "Programming Language",
    ring: 0,
    color: "#3178c6",
    links: ["React.js", "Node.js", "Next.js"],
  },
  {
    name: "Next.js",
    short: "Next.js",
    category: "Frontend Framework",
    ring: 0,
    color: "#fafafa",
    links: ["React.js", "TypeScript", "Node.js"],
  },
  {
    name: "Node.js",
    short: "Node.js",
    category: "JavaScript Runtime",
    ring: 1,
    color: "#5fa04e",
    links: ["Express.js", "MongoDB", "JavaScript"],
  },
  {
    name: "Express.js",
    short: "Express",
    category: "Backend Framework",
    ring: 1,
    color: "#d4d4d8",
    links: ["Node.js", "JWT", "MongoDB"],
  },
  {
    name: "MongoDB",
    short: "MongoDB",
    category: "NoSQL Database",
    ring: 1,
    color: "#00ed64",
    links: ["Node.js", "Express.js"],
  },
  {
    name: "PostgreSQL",
    short: "SQL",
    category: "Relational Database",
    ring: 1,
    color: "#336791",
    links: ["Express.js", "Java"],
  },
  {
    name: "Tailwind",
    short: "Tailwind CSS",
    category: "CSS Framework",
    ring: 1,
    color: "#38bdf8",
    links: ["React.js", "Next.js"],
  },
  {
    name: "Socket.IO",
    short: "Socket",
    category: "Real-Time Communication",
    ring: 1,
    color: "#7ee787",
    links: ["React.js", "Node.js", "Express.js"],
  },
  {
    name: "Git",
    short: "Git",
    category: "Version Control",
    ring: 2,
    color: "#f05032",
    links: ["GitHub"],
  },
  {
    name: "GitHub",
    short: "GitHub",
    category: "Development Platform",
    ring: 2,
    color: "#fafafa",
    links: ["Git", "Google Cloud"],
  },
  {
    name: "JWT",
    short: "JWT",
    category: "Authentication",
    ring: 2,
    color: "#d63aff",
    links: ["Node.js", "Express.js"],
  },
  {
    name: "Google Cloud",
    short: "Cloud",
    category: "Cloud Computing",
    ring: 2,
    color: "#2684ff",
    links: ["GitHub", "Gemini API"],
  },
  {
    name: "OpenAI API",
    short: "OpenAI",
    category: "Artificial Intelligence",
    ring: 2,
    color: "#10a37f",
    links: ["Node.js", "LangChain.js", "MCP"],
  },
  {
    name: "Gemini API",
    short: "Gemini",
    category: "Generative AI",
    ring: 2,
    color: "#8e75b2",
    links: ["Google Cloud", "Node.js"],
  },
  {
    name: "LangChain.js",
    short: "LangChain",
    category: "LLM Framework",
    ring: 2,
    color: "#63d1b4",
    links: ["OpenAI API", "RAG", "LangGraph.js"],
  },
  {
    name: "LangGraph.js",
    short: "LangGraph",
    category: "AI Agent Orchestration",
    ring: 2,
    color: "#a3ff4f",
    links: ["LangChain.js", "AI Agents", "MCP"],
  },
  {
    name: "RAG",
    short: "RAG",
    category: "Knowledge Retrieval",
    ring: 2,
    color: "#f59e0b",
    links: ["LangChain.js", "OpenAI API"],
  },
  {
    name: "MCP",
    short: "MCP",
    category: "Model Context Protocol",
    ring: 2,
    color: "#a78bfa",
    links: ["AI Agents", "Node.js", "LangGraph.js"],
  },
  {
    name: "AI Agents",
    short: "Agents",
    category: "Agentic AI",
    ring: 2,
    color: "#22d3ee",
    links: ["LangGraph.js", "MCP", "OpenAI API"],
  },
];

export const beyondLinks = [
  {
    href: "#services",
    label: "Services",
    hint: "What I offer",
  },
  {
    href: "#experience",
    label: "Experience",
    hint: "Project Experience",
  },
  {
    href: "/projects",
    label: "All Projects",
    hint: "Explore My Work",
  },
  {
    href: profile.github,
    label: "GitHub",
    hint: "Source Code",
    external: true,
  },
  {
    href: profile.linkedin,
    label: "LinkedIn",
    hint: "Connect with Me",
    external: true,
  },
];

export const footerLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Technologies" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];