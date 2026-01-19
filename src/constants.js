// Skills Section Logos
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import csharpLogo from './assets/tech_logo/csharp.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import mcLogo from './assets/tech_logo/mc.png';
import sqlLogo from './assets/tech_logo/sql.png';

// Experience Section Logos
import nastplogo from './assets/company_logo/nastp_logo.png';
import adanLogo from './assets/company_logo/adan_logo.png';

// Education Section Logos
import bimsLogo from './assets/education_logo/bims_logo.png';

// Project Section Logos
import portfolioLogo from './assets/work_logo/portfolio.png';
import quizmasterLogo from './assets/work_logo/quizmaster.jpg';
import healthbridgeLogo from './assets/work_logo/healthbridge.png';

// ========================================
// SKILLS DATA
// ========================================
export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'SQL', logo: sqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C#', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
    ],
  },
];

// ========================================
// EXPERIENCE DATA
// ========================================
export const experiences = [
  {
    id: 0,
    img: nastplogo,
    role: "Software Developer Intern",
    company: "National Aerospace Science & Technology Park (NASTP)",
    date: "November 2024 - May 2025",
    desc: "Worked on enterprise-level applications using .NET Core for backend development, Angular for frontend, and SQL Server for database management. Gained hands-on experience in building scalable web solutions, implementing RESTful APIs, and working with modern development practices in a professional environment.",
    skills: [
      ".NET Core",
      "C#",
      "Angular",
      "TypeScript",
      "SQL Server",
      "RESTful APIs",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    id: 1,
    img: adanLogo,
    role: "Full Stack Developer Intern",
    company: "Adan Institute (NAVTTC Program)",
    date: "September 2024 - October 2024",
    desc: "Completed comprehensive full-stack development training through NAVTTC program, specializing in MERN stack. Developed multiple web applications using MongoDB, Express.js, React.js, and Node.js. Built responsive user interfaces, implemented RESTful APIs, and gained practical experience in modern JavaScript frameworks and database management.",
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Bootstrap",
      "RESTful APIs",
    ],
  },
];

// ========================================
// EDUCATION DATA
// ========================================
export const education = [
  {
    id: 0,
    img: bimsLogo,
    school: "Barani Institute of Management Sciences",
    date: "November 2021 - July 2025",
    grade: "3.51 CGPA",
    desc: "I completed my Bachelor's degree in Computer Science (B.Sc.) from Barani Institute of Management Sciences, Rawalpindi. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at BIMS allowed me to work on projects that applied theoretical concepts to real-world problems.",
    degree: "Bachelor of Science - BSC (Computer Science)",
  },
];

// ========================================
// PROJECTS DATA
// ========================================
export const projects = [
  {
    id: 0,
    title: "Personal Portfolio Website",
    description: "A modern, responsive portfolio website built with React.js and Tailwind CSS showcasing my professional journey, skills, and projects. Features include smooth animations, interactive UI components, dark theme, and integrated contact form with EmailJS. The portfolio demonstrates my expertise in frontend development and modern web technologies, providing an engaging user experience across all devices.",
    image: portfolioLogo,
    tags: ["React JS", "Tailwind CSS", "JavaScript", "EmailJS", "Responsive Design"],
    github: "https://github.com/yourusername/portfolio",
    webapp: "https://zainabzafar.vercel.app/",
  },
  {
    id: 1,
    title: "QuizMaster - Interactive Quiz Platform",
    description: "An engaging and interactive quiz application built with React.js featuring multiple difficulty levels (Easy, Medium, Hard), timed challenges, progress tracking, and comprehensive result analysis. Users can test their knowledge across various topics, track their performance, and compete on the leaderboard. The platform offers unlimited attempts with detailed statistics including 50+ questions across 3 difficulty levels.",
    image: quizmasterLogo,
    tags: ["React JS", "JavaScript", "Quiz API", "State Management", "Responsive Design"],
    github: "https://github.com/yourusername/quizmaster",
    webapp: "https://quizmaster-zainab.vercel.app/",
  },
  {
    id: 2,
    title: "HealthBridge - Patient Management System",
    description: "A comprehensive healthcare management platform built with the MERN stack, enabling patients to manage appointments, view medical records, access prescriptions, and track lab reports. Features include a user-friendly dashboard with real-time health alerts, appointment scheduling with doctors, prescription management, and detailed analytics. The system provides secure authentication, role-based access, and responsive design for seamless healthcare management on any device.",
    image: healthbridgeLogo,
    tags: ["React JS", "Node.js", "MongoDB", "Express", "Healthcare", "Dashboard", "Authentication"],
    github: "https://github.com/yourusername/healthbridge",
    webapp: "https://healthbridge-zainab.vercel.app/",
  },
];