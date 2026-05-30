export const personalInfo = {
  name: "Kajal Katiyar",
  firstName: "Kajal",
  lastName: "Katiyar",
  email: "kajalkatiyar2005@gmail.com",
  phone: "7303314597",
  linkedin: "https://www.linkedin.com/in/kajal-katiyar",
  linkedinDisplay: "linkedin.com/in/kajal-katiyar",
  github: "https://github.com/KajalK11",
  githubDisplay: "github.com/KajalK11",
  resumePath: "/assets/resume/Kajal_Katiyar_Resume.pdf",
  resumeFilename: "Kajal_Katiyar_Resume.pdf",
  roles: [
    "Software Engineering Intern",
    "Full Stack Developer",
    "AI & ML Engineer",
    "React Developer",
    "Backend Developer",
  ],
};

export const professionalSummary =
  "Computer Science Engineering student seeking Software Engineering and Full Stack Development internships, with hands-on experience building scalable web applications, REST APIs, and machine learning systems. Proficient in React, FastAPI, TensorFlow, and SQL. Strong foundation in object-oriented programming, databases, and software engineering principles.";

export const aboutContent = {
  introduction:
    "I am a Computer Science Engineering student at ITM University Gwalior with a passion for building intelligent, scalable software—from immersive 3D web experiences to production-ready APIs and machine learning pipelines.",
  education: {
    degree: "B.Tech in Computer Science Engineering",
    institution: "ITM University Gwalior",
    period: "2023 – 2027",
  },
  careerGoals:
    "I am actively seeking Software Engineering and Full Stack Development internships where I can contribute to impactful products while growing expertise in modern web stacks, cloud-ready backends, and applied AI.",
  summary: professionalSummary,
};

export const skillCategories = [
  {
    id: "languages",
    title: "Languages",
    icon: "code",
    skills: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout",
    skills: [
      "React",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Vite",
      "Framer Motion",
      "Three.js",
      "React Three Fiber",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "server",
    skills: ["Spring Boot", "FastAPI", "Flask", "REST APIs"],
  },
  {
    id: "aiml",
    title: "AI/ML & Analytics",
    icon: "brain",
    skills: [
      "TensorFlow",
      "OpenCV",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Tableau",
      "Power BI",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    skills: ["MySQL", "SQLite"],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "tools",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "IntelliJ IDEA",
      "Android Studio",
    ],
  },
];

export const projects = [
  {
    id: "vedroots",
    title: "Vedroots — Virtual Herbal Garden",
    year: "2026",
    gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    accent: "#10b981",
    techStack: [
      "React",
      "Three.js",
      "React Three Fiber",
      "FastAPI",
      "Framer Motion",
      "Python",
    ],
    description:
      "Engineered a 3D virtual herbal garden platform enabling interactive exploration of over 50 medicinal plants. Used React Three Fiber for real-time rendering and Framer Motion for fluid UI transitions.",
    highlights: [
      "Interactive 3D exploration of 50+ medicinal plants",
      "Real-time rendering with React Three Fiber",
      "Designed and deployed 6 FastAPI REST endpoints for data retrieval, multimedia content serving, and favorites management",
      "Reduced frontend data load time by 30%",
    ],
    github: "https://github.com/KajalK11",
    demo: "https://github.com/KajalK11",
  },
  {
    id: "rag-assistant",
    title: "AI Data Assistant with RAG",
    year: "2026",
    gradient: "from-blue-500/20 via-indigo-500/10 to-violet-500/20",
    accent: "#6366f1",
    techStack: [
      "Python",
      "FastAPI",
      "SQLite",
      "Natural Language Processing",
      "Semantic Retrieval",
    ],
    description:
      "Built a Retrieval-Augmented Generation (RAG) document assistant supporting PDF and TXT file ingestion, semantic text chunking, and context-aware natural language querying over custom knowledge bases.",
    highlights: [
      "PDF and TXT ingestion with semantic text chunking",
      "Context-aware natural language querying",
      "FastAPI backend with SQLite-based document indexing",
      "Fast and accurate query responses over custom knowledge bases",
    ],
    github: "https://github.com/KajalK11/AI-data-assistant",
    demo: "https://github.com/KajalK11/AI-data-assistant",
  },
  {
    id: "waste-segregation",
    title: "AI-Based Waste Segregation System",
    year: "2025",
    gradient: "from-amber-500/20 via-orange-500/10 to-red-500/20",
    accent: "#f59e0b",
    techStack: [
      "TensorFlow",
      "OpenCV",
      "Flask",
      "MobileNetV2",
      "Deep Learning",
      "Python",
    ],
    description:
      "Developed a computer vision classification system using MobileNetV2 transfer learning to categorize waste into 5 recyclable and non-recyclable classes, achieving 90% validation accuracy.",
    highlights: [
      "MobileNetV2 transfer learning for 5-class waste categorization",
      "90% validation accuracy",
      "TensorFlow inference pipeline via Flask REST API",
      "OpenCV image preprocessing for real-time detection from uploaded images",
    ],
    github: "https://github.com/KajalK11",
    demo: "https://github.com/KajalK11",
  },
  {
    id: "real-estate",
    title: "Real Estate Price Prediction System",
    year: "2024",
    gradient: "from-purple-500/20 via-pink-500/10 to-rose-500/20",
    accent: "#a855f7",
    techStack: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Streamlit",
      "Machine Learning",
    ],
    description:
      "Performed exploratory data analysis and feature engineering on over 10,000 housing records, then trained Ridge, Lasso, and Gradient Boosting regression models to predict property prices with optimized error metrics.",
    highlights: [
      "EDA and feature engineering on 10,000+ housing records",
      "Ridge, Lasso, and Gradient Boosting regression models",
      "Optimized error metrics for price prediction",
      "Interactive Streamlit dashboards for data-driven market analysis",
    ],
    github: "https://github.com/KajalK11/Real-Estate-Price-Predictor",
    demo: "https://github.com/KajalK11/Real-Estate-Price-Predictor",
  },
];

export const experiences = [
  {
    id: "navodita",
    role: "Frontend Developer Intern",
    company: "Navodita Infotech",
    period: "Jun 2024 – Aug 2024",
    type: "Internship",
    description:
      "Developed and delivered over 10 responsive user interface components using HTML5, CSS3, and JavaScript for client-facing web applications, improving cross-device compatibility and page performance.",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
  },
  {
    id: "excelerate",
    role: "Flutter Development Intern",
    company: "Excelerate",
    period: "Jan 2024 – Mar 2024",
    type: "Internship",
    description:
      "Contributed to mobile application development lifecycle by maintaining sprint documentation, coordinating a 3-member sub-team, and tracking milestone delivery within an Agile workflow.",
    skills: ["Flutter", "Agile", "Team Coordination", "Documentation"],
  },
  {
    id: "codecraft",
    role: "Event Head",
    company: "CodeCraft Society, ITM University",
    period: "2023 – Present",
    type: "Leadership",
    description:
      "Organized 4 technical events and coding competitions, leading a team of 10 volunteers to manage end-to-end operations for over 200 student participants.",
    skills: ["Leadership", "Event Management", "Team Building"],
  },
];

export const achievements = [
  {
    id: "best-idea",
    title: "Best Idea Award",
    issuer: "GDG Gwalior Build with AI 2.0 Hackathon",
    year: "2024",
    type: "award",
  },
  {
    id: "ml-bootcamp",
    title: "Machine Learning Bootcamp",
    issuer: "Google Developer Student Club and TensorFlow",
    year: "",
    type: "certification",
  },
  {
    id: "git-bootcamp",
    title: "Git and GitHub Bootcamp",
    issuer: "LetsUpgrade",
    year: "",
    type: "certification",
  },
  {
    id: "hackathons",
    title: "Hackathon Participant",
    issuer: "Adobe Hackathon, Smart India Hackathon, IEEE Hackathon",
    year: "",
    type: "participation",
  },
  {
    id: "ieee-volunteer",
    title: "Technical Volunteer",
    issuer: "IEEE Hackathon",
    year: "",
    type: "volunteer",
  },
  {
    id: "analytics-itm",
    title: "Data Analytics Certification",
    issuer: "ITM University",
    year: "",
    type: "certification",
  },
  {
    id: "analytics-iic",
    title: "Data Analytics Certification",
    issuer: "IIC ITM Gwalior",
    year: "",
    type: "certification",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
