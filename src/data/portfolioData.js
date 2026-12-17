export const personalInfo = {
  name: "Fathima Hiba V",
  title: "Full Stack Developer",
  location: "Dubai, UAE",
  kicker: "// Full-Stack & MERN Developer · Dubai, UAE",
  email: "hibavalassery@gmail.com",
  phone: "+971 55 756 2282",
  phoneRaw: "+971557562282",
  whatsappUrl: "https://wa.me/971557562282",
  linkedinUrl: "https://www.linkedin.com/in/fathima-hiba-v-266b5326a/",
  githubUrl: "https://github.com/Fthmhiba",
  cvUrl: "/Fathima_Hiba_Full_Stack_Developer_CV.pdf",
  summary:
    "Full Stack Developer with 2+ years of professional web development experience and prior MERN Stack internship experience. Delivered 15+ client projects for businesses across the UK, UAE, KSA, Qatar, and the wider GCC. Skilled in React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB, with experience building responsive web applications, RESTful APIs, JWT authentication, and role-based access control (RBAC). Experienced in Agile delivery and Git/GitHub workflows. Based in Dubai, UAE, and seeking a Full Stack or MERN Developer role.",
  lede:
    "Full Stack Developer with 2+ years of professional web development experience. Delivered 15+ client web platforms across the UK, UAE, KSA, Qatar, and wider GCC using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, and Laravel.",
  stats: [
    { count: 15, suffix: "+", label: "client projects delivered" },
    { text: "2+ years commercial experience" },
    { text: "Available immediately · Relocation & remote" },
  ],
  workMode: "Open to on-site, hybrid, and remote roles",
  availability: "Available immediately",
  region: "Open to relocation across the UAE, GCC, or remote work",
};

export const marqueeTechnologies = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Laravel",
  "Tailwind CSS",
  "Supabase",
  "MySQL",
  "RESTful APIs",
  "JWT Auth & RBAC",
  "Stripe",
  "Git & GitHub",
  "WordPress",
  "Agile",
];

export const projectTechFilters = [
  { id: "All", label: "All", tags: [] },
  { id: "React", label: "React", tags: ["react", "react.js"] },
  { id: "Laravel", label: "Laravel", tags: ["laravel"] },
  { id: "WordPress", label: "WordPress", tags: ["wordpress"] },
  { id: "Next.js", label: "Next.js", tags: ["next.js"] },
  { id: "Node.js", label: "Node.js", tags: ["node.js"] },
  { id: "TypeScript", label: "TypeScript", tags: ["typescript"] },
  { id: "Supabase", label: "Supabase", tags: ["supabase"] },
  { id: "Tailwind CSS", label: "Tailwind CSS", tags: ["tailwind css"] },
  { id: "REST APIs", label: "REST APIs", tags: ["rest api", "rest apis"] },
];

export const projects = [
  {
    id: "01",
    tagline: "01 / Booking & Commerce",
    category: "Commerce",
    title: "Fantasy Ladies Salon",
    url: "https://www.fantasyladiessalonuae.com/",
    image: "/img/salon.jpg",
    description:
      "On-demand home salon booking platform built with Laravel, MySQL, role-based access control (RBAC), and Stripe payment integration. Built the complete client flow: service catalog, custom packages, cart, and appointment scheduling against REST APIs.",
    outcome: "Powers doorstep booking & Stripe checkout for 20,000+ home sessions (4.9/5 rating).",
    tags: ["Laravel", "MySQL", "RBAC", "Stripe", "React", "REST API"],
    featured: true,
  },
  {
    id: "02",
    tagline: "02 / Logistics & Tracking",
    category: "Logistics",
    title: "AZKA Logistics",
    url: "https://azkalogistics.com/",
    image: "/img/azka.jpg",
    description:
      "React-based shipping and logistics platform featuring real-time shipment tracking, quote generation, service management, and a bilingual English/Arabic layout designed for regional GCC freight operations.",
    outcome: "Bilingual EN/AR freight & live shipment tracking portal serving regional GCC routes.",
    tags: ["React", "Laravel", "Tailwind CSS", "Shipment Tracking", "Vite"],
    featured: true,
  },
  {
    id: "03",
    tagline: "03 / Assistive Platform",
    category: "Assistive Tech",
    title: "Scribble",
    url: "https://github.com/Fthmhiba",
    image: "/img/scribble.svg",
    description:
      "React and Supabase platform for dysgraphia support featuring real-time data synchronization, handwriting stroke guidance, progress analytics, and accessible visual-motor interfaces.",
    outcome: "Real-time stroke feedback & student progress sync with ~22ms Supabase WebSocket latency.",
    tags: ["React.js", "Supabase", "Real-Time Sync", "Tailwind CSS", "TypeScript"],
    featured: true,
  },
  {
    id: "04",
    tagline: "04 / IoT & Enterprise",
    category: "Systems",
    title: "IV RFID Solutions",
    url: "https://www.iv-rfid.com/",
    image: "/img/ivrfid.jpg",
    description:
      "Commercial RFID security, asset-tracking, and IoT interfaces: product catalog connected to real-time inventory systems with RFID scanner integration and Supabase synchronization.",
    outcome: "Unified RFID catalog & real-time inventory sync for contactless enterprise access deployments.",
    tags: ["React", "Supabase", "IoT Integration", "Next.js", "REST APIs"],
    featured: true,
  },
  {
    id: "05",
    tagline: "05 / Corporate Agency",
    category: "Corporate",
    title: "Ecraftz Info Solutions",
    url: "https://www.ecraftz.com/",
    image: "/img/ecraftz.jpg",
    description:
      "Corporate platform for a Dubai software agency delivering 15+ client web projects across UK, UAE, KSA, and Qatar — custom web applications, SaaS ERP/CRM, and lead capture routing.",
    outcome: "Flagship agency hub supporting 15+ international client deliveries and rapid consultation routing.",
    tags: ["Next.js", "React.js", "Node.js", "TypeScript", "WordPress"],
    featured: true,
  },
  {
    id: "06",
    tagline: "06 / Government Liaison",
    category: "Government",
    title: "Sharp Time Attestation",
    url: "https://sharptimeattestation.com/",
    image: "/img/sharptime.jpg",
    description:
      "UAE government liaison portal for certificate attestation, visa workflows, legal translation, and company formation. Service search, structured inquiry routing, and automated WhatsApp lead capture.",
    outcome: "Streamlined service search & automated WhatsApp inquiry routing for UAE attestation workflows.",
    tags: ["Laravel", "React", "Tailwind CSS", "REST APIs"],
    featured: true,
  },
];

export const experience = [
  {
    id: "ecraftz",
    period: "July 2025 – October 2026",
    location: "Dubai, UAE",
    role: "Full Stack Developer",
    company: "Ecraftz Info Solutions",
    highlights: [
      "Delivered 15+ client web projects for businesses across the UK, UAE, KSA, Qatar, and other GCC markets.",
      "Developed and maintained web applications using React.js, Next.js, Node.js, and WordPress, delivering features and resolving production issues.",
      "Built and integrated RESTful APIs with Express.js and MongoDB, connecting frontend interfaces to backend data workflows.",
      "Collaborated with stakeholders to translate requirements into implementable features using Agile practices.",
    ],
  },
  {
    id: "envaq",
    period: "September 2024 – May 2025",
    location: "Web Developer",
    role: "Web Developer",
    company: "Envaq Technologies Ltd",
    highlights: [
      "Developed reusable React.js components to support consistency across application pages.",
      "Investigated and resolved frontend defects and cross-browser issues to improve UI reliability.",
    ],
  },
  {
    id: "softronics",
    period: "August 2023 – April 2024",
    location: "MERN Stack Intern",
    role: "MERN Stack Developer Intern",
    company: "Softronics",
    highlights: [
      "Built MERN stack features, including MongoDB data models and Express.js REST API endpoints.",
      "Wrote and optimised MongoDB queries to support application data workflows.",
    ],
  },
];

export const education = {
  degree: "BSc Computer Science",
  institution: "AWH Special College, Kozhikode",
  period: "2020 – 2023",
};

export const certifications = [
  {
    id: "genai",
    title: "Generative AI Bootcamp Certification",
    issuer: "Outskill",
    period: "January 2026",
  },
  {
    id: "prompt",
    title: "AI Prompt Engineering Certification",
    issuer: "Dubai Future Foundation",
    period: "June 2026",
  },
];

export const additionalInfo = [
  {
    id: "avail",
    label: "Availability",
    value: "Available immediately",
  },
  {
    id: "workmode",
    label: "Work Mode",
    value: "On-site, hybrid, or remote",
  },
  {
    id: "region",
    label: "Relocation / Mobility",
    value: "Open to relocation across the UAE, GCC, or remote work",
  },
];

export const coreStack = [
  {
    id: "01",
    name: "React.js",
    role: "Component UI & SPAs",
    focus: "Frontend",
  },
  {
    id: "02",
    name: "Next.js",
    role: "SSR & Full-Stack Apps",
    focus: "Frontend / SSR",
  },
  {
    id: "03",
    name: "Node.js",
    role: "Scalable Backend Services",
    focus: "MERN Backend",
  },
  {
    id: "04",
    name: "Express.js",
    role: "RESTful APIs & JWT Auth",
    focus: "MERN Backend",
  },
  {
    id: "05",
    name: "MongoDB",
    role: "Schema Design & Query Tuning",
    focus: "Database",
  },
  {
    id: "06",
    name: "Laravel",
    role: "Client Portals, RBAC & Payments",
    focus: "PHP Backend",
  },
  {
    id: "07",
    name: "TypeScript",
    role: "Type-Safe Production Code",
    focus: "Language",
  },
];

export const alsoWorkedWith = [
  "MySQL",
  "Supabase",
  "PHP",
  "Tailwind CSS",
  "WordPress",
  "WooCommerce",
  "Stripe",
  "JWT & RBAC",
  "Git & GitHub",
  "Vercel",
  "CI/CD",
];

export const clientLogos = [
  { name: "Fantasy Ladies Salon", sector: "UAE · Commerce" },
  { name: "AZKA Logistics", sector: "GCC · Freight" },
  { name: "IV RFID Solutions", sector: "UAE · IoT & RFID" },
  { name: "Ecraftz Info Solutions", sector: "Dubai · Agency" },
  { name: "Sharp Time Attestation", sector: "UAE · Gov Liaison" },
];

export const testimonials = [
  {
    id: "t1",
    quote:
      "Hiba took our doorstep booking flow from concept to production quickly — package selection, Stripe checkout, and staff scheduling worked smoothly from launch day.",
    author: "Operations Lead",
    company: "Fantasy Ladies Salon",
    project: "Booking & Commerce Platform",
  },
  {
    id: "t2",
    quote:
      "Clean communication and reliable delivery across multiple GCC client builds. She handles both React frontends and Laravel/Node backends without needing hand-holding.",
    author: "Engineering Manager",
    company: "Ecraftz Info Solutions",
    project: "15+ Client Web Projects",
  },
  {
    id: "t3",
    quote:
      "Our bilingual English/Arabic portal and shipment quote workflow came together fast, with sharp attention to mobile responsiveness and tracking clarity.",
    author: "Project Stakeholder",
    company: "AZKA Logistics",
    project: "GCC Logistics Portal",
  },
];
