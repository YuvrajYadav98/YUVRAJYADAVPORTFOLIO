export const profile = {
  name: "Yuvraj Yadav",
  role: "MERN Full-Stack Developer",
  headline: "MERN Full-Stack Developer | React.js, Node.js & AI Integration",
  tagline:
    "I build full-stack web apps with React, Next.js, Node.js and MongoDB. My projects use AI to create short video ads and help EV drivers find and book chargers.",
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
  "Full-Stack Developer",
  "MERN Developer",
  "B.Tech CSE Student",
];
export const heroCode = `const yuvraj = {
  role: 'Full-Stack Developer',
  skills: ['React', 'Next.js', 'Node.js'],
  tools: ['Gemini', 'OpenAI', 'Git'],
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
export const projects = [
  {
    id: "video",
    title: "AI Short Video Ads Generator",
    product: "AI-powered SaaS",
    role: "Full-Stack Developer",
    description:
      "A platform for creating video ads with Gemini and Google Cloud. An admin dashboard tracks usage, subscriptions and API activity.",
    caseStudy:
      "I connected the Gemini API to Google Cloud for content and video generation. I used Clerk for sign-in, role-based access and subscription billing, built REST APIs for user and payment operations, and integrated Sentry to monitor errors and performance.",
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Gemini API"],
    categories: ["All", "SaaS", "PostgreSQL"],
    cover: "/ai.jpg",
    liveUrl: null,
    demo: false,
  },
  {
    id: "ev",
    title: "EV SmartCharge",
    product: "EV charging station management",
    role: "MERN Stack Developer",
    description:
      "Drivers can manage vehicles, search for stations, check live charger availability and book a charging slot.",
    caseStudy:
      "I used Socket.IO to keep drivers and station admins up to date when a charger changes status. The OpenAI assistant checks compatibility, estimates cost and recommends stations by distance, charging power, availability and price. React dashboards show bookings, usage and revenue.",
    tags: ["React.js", "Node.js", "MongoDB", "Socket.IO", "OpenAI API"],
    categories: ["All", "MERN", "Real-time"],
    cover: "/ev.webp",
    liveUrl: null,
    demo: false,
  },
];
export const projectPageFilters = [
  "All",
  "MERN",
  "SaaS",
  "Real-time",
  "PostgreSQL",
].map((id) => ({ id, label: id }));
export const experience = projects.map((p, i) => ({
  company: p.title,
  role: p.role,
  location: i ? "MongoDB" : "PostgreSQL",
  period: i ? "EV charging" : "AI SaaS",
  current: false,
  bullets: i
    ? [
        "Built REST APIs for vehicles, stations, chargers, bookings, payments and reviews with Express and Mongoose.",
        "Secured driver, station admin and super admin access with JWT, bcrypt and role-based permissions.",
        "Used Socket.IO for live updates when chargers become available, occupied, offline or under maintenance.",
        "Connected the OpenAI API to station search, charging estimates, compatibility checks and booking tools.",
        "Built responsive dashboards using React Router, Tailwind CSS, Axios and Recharts.",
      ]
    : [
        "Integrated Gemini for ad content and Google Cloud for video generation, processing and deployment.",
        "Implemented authentication, user management, role-based access and subscription billing with Clerk.",
        "Built REST APIs for authentication, payments, AI services and user operations with Node.js and Express.",
        "Tracked user activity, API usage and subscriptions in an admin dashboard backed by PostgreSQL on Neon.",
        "Set up error and performance monitoring with Sentry and CI/CD workflows with Git and GitHub.",
      ],
}));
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
  { name: "Programming in Java", level: "NPTEL · SWAYAM" },
  { name: "Frontend Developer (React)", level: "HackerRank · 2026" },
  { name: "Node.js", level: "HackerRank · 2026" },
];
export const aiTools = [
  {
    name: "Gemini API",
    role: "Ad content",
    text: "Generates content for short video ads and supports user interactions.",
  },
  {
    name: "OpenAI API",
    role: "Charging assistant",
    text: "Connects EV drivers to station search, cost estimates and booking tools.",
  },
  {
    name: "Google Cloud",
    role: "Video processing",
    text: "Handles video generation, processing and deployment for the ads platform.",
  },
];
export const specializations = [
  [
    "Full stack",
    "MERN Applications",
    "I connect web interfaces to REST APIs, authentication and database services.",
    ["React.js", "Express.js", "MongoDB", "Node.js"],
  ],
  [
    "Frontend",
    "Responsive Interfaces",
    "I build booking flows and interactive analytics dashboards.",
    ["Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  ],
  [
    "Backend",
    "APIs & Data",
    "I model application data and use middleware to control access.",
    ["Mongoose", "PostgreSQL", "JWT", "Socket.IO"],
  ],
  [
    "AI integration",
    "AI Applications",
    "I use prompt engineering and tool calling to connect AI to real application data.",
    ["Gemini API", "OpenAI API", "Google Cloud"],
  ],
].map(([kicker, title, text, tags]) => ({ kicker, title, text, tags }));
export const protocols = specializations.map(({ title, text, tags }, i) => ({
  id: "P.0" + (i + 1),
  icon: ["stack", "window", "globe", "gear"][i],
  title,
  text,
  tech: tags,
  modules: [
    [
      "React applications",
      "REST API integration",
      "Role-based access control",
      "User management",
      "Payment integration with Razorpay API",
      "GitHub CI/CD workflows",
    ],
    [
      "Responsive layouts",
      "Client-side routing",
      "Booking forms",
      "Live charger status",
      "Usage and revenue charts",
      "Administration panels",
    ],
    [
      "Express middleware",
      "MongoDB data models",
      "PostgreSQL on Neon",
      "JWT authentication",
      "Password hashing with bcrypt",
      "Error monitoring with Sentry",
    ],
    [
      "Prompt engineering",
      "AI ad content",
      "Cloud video generation",
      "Tool calling",
      "Charging cost estimates",
      "Station recommendations",
    ],
  ][i],
  stats: [
    { value: ["MERN", "React", "REST", "AI"][i], label: "Focus" },
    { value: ["Clerk", "Recharts", "JWT", "Gemini"][i], label: "Integration" },
  ],
}));
export const techOrbit = [
  {
    name: "React.js",
    short: "React",
    category: "Frontend Library",
    ring: 0,
    color: "#58c4dc",
    links: ["Next.js", "JavaScript", "Java"],
  },
  {
    name: "JavaScript",
    short: "JS",
    category: "Language",
    ring: 0,
    color: "#f7df1e",
    links: ["React.js", "Java", "Next.js"],
  },
  {
    name: "Java",
    short: "Java",
    category: "Language",
    ring: 0,
    color: "#3178c6",
    links: ["JavaScript", "PostgreSQL"],
  },
  {
    name: "Next.js",
    short: "Next.js",
    category: "Frontend Framework",
    ring: 0,
    color: "#fafafa",
    links: ["React.js", "Java", "Node.js"],
  },
  {
    name: "Node.js",
    short: "Node.js",
    category: "Runtime",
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
    category: "Database",
    ring: 1,
    color: "#00ed64",
    links: ["Node.js", "Express.js"],
  },
  {
    name: "Tailwind",
    short: "Tailwind CSS",
    category: "Styling",
    ring: 1,
    color: "#38bdf8",
    links: ["React.js", "Next.js"],
  },
  {
    name: "Git",
    short: "Git",
    category: "Tool & Utility",
    ring: 2,
    color: "#f05032",
    links: ["GitHub"],
  },
  {
    name: "GitHub",
    short: "GitHub",
    category: "Tool & Utility",
    ring: 2,
    color: "#fafafa",
    links: ["Git", "Google Cloud"],
  },
  {
    name: "JWT",
    short: "JWT",
    category: "Auth",
    ring: 2,
    color: "#d63aff",
    links: ["Node.js", "Express.js"],
  },
  {
    name: "PostgreSQL",
    short: "SQL",
    category: "Database",
    ring: 2,
    color: "#ff6c37",
    links: ["Express.js", "JWT"],
  },
  {
    name: "Google Cloud",
    short: "Cloud",
    category: "Cloud platform",
    ring: 2,
    color: "#2684ff",
    links: ["Git"],
  },
  {
    name: "OpenAI API",
    short: "OpenAI",
    category: "AI Tooling",
    ring: 2,
    color: "#e4e4e7",
    links: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    name: "Gemini API",
    short: "Gemini",
    category: "AI Tooling",
    ring: 2,
    color: "#d4a574",
    links: ["Google Cloud", "Node.js"],
  },
  {
    name: "Socket.IO",
    short: "Socket",
    category: "Real-time updates",
    ring: 2,
    color: "#7ee787",
    links: ["React.js", "Node.js", "Express.js"],
  },
];

export const beyondLinks = [
  { href: "#services", label: "Services", hint: "What I offer" },
  { href: "#experience", label: "Experience", hint: "Career" },
  { href: "/projects", label: "All Projects", hint: "Work" },
  { href: profile.github, label: "GitHub", hint: "Source", external: true },
];

export const footerLinks = [
  { href: "/#home", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];
