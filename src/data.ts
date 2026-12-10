export const links = {
  github: "https://github.com/chaithra50",
  githubUser: "chaithra50",
  linkedin: "https://www.linkedin.com/in/chaithra-bh-47a512285",
  email: "chaithrabh58@gmail.com",
  resume: "/Chaithra_BH_Resume.pdf",
};

export const roles = ["Full Stack Developer", "Software Developer", "Java Developer", "Software Engineering Intern"];

export const skills = [
  { title: "Programming Languages", items: ["Java", "Python", "SQL"] },
  { title: "Frontend Development", items: ["React.js", "HTML5", "CSS3"] },
  { title: "Backend Development", items: ["Node.js", "Express.js", "REST APIs", "Spring Boot"] },
  { title: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL", "Redis"] },
  { title: "Tools & Technologies", items: ["Kafka", "Docker", "GitHub Actions", "AWS EC2", "WebSocket", "JWT"] },
  { title: "Other Technical Skills", items: ["OOP", "DBMS", "Data Structures & Algorithms", "IoT", "Blockchain", "Japanese (Beginner)"] },
];

export type Project = {
  id: string; title: string; short: string; featured?: boolean; tech: string[];
  problem: string; overview: string; contribution: string[]; features: string[]; flow: string[];
  repo?: string; live?: string; grad: string;
};

export const projects: Project[] = [
  {
    id: "carbon", featured: true, grad: "from-emerald-400/40 via-cyan-500/30 to-violet-600/40",
    repo: "https://github.com/chaithra50/CARBONCREDIT_FARM",
    title: "AI & Blockchain Based Carbon Credit System for Sustainable Agriculture",
    short: "Final-year project: a Carbon Credit Farming DAO that lets farmers earn verified carbon credits for sustainable practices.",
    tech: ["IoT", "AI", "Blockchain", "Smart Contracts", "Satellite Data"],
    problem: "Farmers who follow sustainable practices need a transparent, verifiable way to be rewarded for the carbon they store in their soil.",
    overview: "A decentralized platform (Carbon Credit Farming DAO) where farmers earn carbon credits for sustainable agricultural practices. Sensor and satellite data feed AI models that estimate soil carbon, and smart contracts handle credit generation and distribution.",
    contribution: ["Designed the decentralized platform for farmers to earn carbon credits.", "Prototyped IoT sensor and satellite data integration for soil and environmental monitoring.", "Built AI models to analyze soil carbon levels and assist in verifying carbon sequestration.", "Designed the blockchain smart contract architecture for transparent credit generation and distribution."],
    features: ["IoT and satellite monitoring of soil and environment", "AI-assisted soil carbon analysis", "Verification of carbon sequestration", "Transparent credit generation and distribution on-chain"],
    flow: ["IoT sensors + satellite data", "AI soil carbon analysis", "Sequestration verification", "Smart contract issues credits", "Farmer receives credits"],
  },
  {
    id: "lumora", featured: true, grad: "from-violet-500/40 via-blue-500/30 to-cyan-400/40",
    repo: "https://github.com/chaithra50/ecommerce-order-tracker",
    title: "Lumora: E-Commerce Order Management System",
    short: "Full-stack platform with 3 Spring Boot microservices, a React frontend, Kafka, Redis and live order updates.",
    tech: ["Java", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "React", "Docker", "AWS"],
    problem: "Customers expect to see order status change instantly, without the system polling the database or letting order logic drift out of order.",
    overview: "A full-stack e-commerce order management platform made of 3 Spring Boot microservices and a React frontend, with JWT authentication, role-based access control and an enforced order-status state machine with audit logging.",
    contribution: ["Built the full-stack platform: 3 Spring Boot microservices + React frontend.", "Used Kafka to decouple order processing from real-time delivery over WebSocket.", "Added Redis read-through caching for frequently accessed order and user data.", "Containerized with Docker, built CI/CD with GitHub Actions, deployed to AWS EC2."],
    features: ["JWT authentication and role-based access control", "Order-status state machine with audit logging", "Live order updates over WebSocket, no polling", "Redis caching to reduce database load", "Automated tests and image builds on every push"],
    flow: ["React frontend", "Spring Boot services (JWT + RBAC)", "PostgreSQL + Redis cache", "Kafka event stream", "WebSocket live updates"],
  },
];

export const education = [
  { school: "Sahyadri College of Engineering and Management, Adyar", what: "Bachelor of Engineering in Information Science", when: "Graduating 2027", score: "CGPA 7.95" },
  { school: "Gov PU College Kombettu", what: "Karnataka State Board, 12th", when: "2023", score: "89.8%" },
  { school: "Shri Gajanana English Medium School", what: "Karnataka State Board, 10th", when: "2021", score: "85.6%" },
];

export const certs = [
  { name: "Machine Learning (Elite)", org: "NPTEL", star: true },
  { name: "Full Stack Development (MERN Stack)", org: "Technical Career Education, Sahyadri College of Engineering and Management" },
];

export const achievements = [
  "Participated in Manoeuvre, Techkriti'24, the annual technical and entrepreneurial festival of IIT Kanpur.",
  "Participated in the Cognizant Technoverse Hackathon 2026.",
];
