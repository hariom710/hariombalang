import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  CAPGEMINI,
  INFOSYS_COMPANY,
  threejs,
  evoptima,
  safari,
  crypto,
  ISRO,
  HACKERRANK,
  EC_COUNCIL,
  ORACLE1,
  SMARTBRIDGE,
  EDUNET,
  DJANGO,
  SPORT,
  INFOSYS,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Cloud & DevOps Engineer",
    icon: mobile,
  },
  {
    title: "Python Developer",
    icon: web,
  },
  {
    title: "AI/ML",
    icon: backend,
  },
  {
    title: "Ethical Hacking",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "Figma",
    icon: figma,
  },
  {
    name: "Docker",
    icon: docker,
  },
];

export const skillCategories = [
  {
    category: "Backend & APIs",
    items: ["Python", "Django", "C# / .NET", "REST APIs", "Node.js", "T-SQL / SQLite"],
  },
  {
    category: "AI / Machine Learning & Data",
    items: ["XGBoost", "Random Forest", "Linear Regression", "Data Analysis", "Geodata Processing", "OCI AI"],
  },
  {
    category: "Frontend & Interactive UI",
    items: ["React", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS", "Three.js", "HTML5 / CSS3"],
  },
  {
    category: "Cloud, DevOps & Platforms",
    items: ["Git", "Docker", "CI/CD Pipelines", "MongoDB", "Salesforce Flows / LWC", "Figma"],
  },
];

const experiences = [
  {
    title: "Trainee Analyst",
    company_name: "Capgemini",
    icon: CAPGEMINI,
    iconBg: "#383E56",
    date: "Jan 2026 - Present",
    points: [
      "Developing enterprise backend systems using C#, .NET, and REST APIs for scalable applications.",
      "Writing optimized SQL queries using T-SQL for efficient data retrieval and processing.",
      "Building and maintaining backend components with focus on performance and reliability.",
      "Working with Git, Docker, and CI/CD pipelines in Agile/Scrum-based development environments.",
      "Collaborating with cross-functional teams to deliver high-quality software solutions.",
    ],
  },
  {
    title: "Python Developer Intern",
    company_name: "Infosys Springboard",
    icon: INFOSYS_COMPANY,
    iconBg: "#E6DEDD",
    date: "Aug 2025 - Oct 2025",
    points: [
      "Developed a crypto portfolio management system using Python and machine learning techniques.",
      "Performed data preprocessing and analysis on real-time cryptocurrency datasets.",
      "Integrated external APIs to fetch and process live market data.",
      "Implemented regression-based models for price trend prediction and insights generation.",
    ],
  },
  {
    title: "Salesforce Developer Intern",
    company_name: "SmartBridge",
    icon: SMARTBRIDGE,
    iconBg: "#1F2937",
    date: "Jun 2025 - Jul 2025",
    points: [
      "Developed a Smart Farm-to-Market Management System using Salesforce platform.",
      "Designed custom objects, relationships, and implemented business logic using Flows and Validation Rules.",
      "Automated processes like subsidy application, transport scheduling, and invoice generation using Salesforce automation tools.",
      "Worked on reports and dashboards to provide real-time insights and improve decision-making.",
      "Gained hands-on experience in Salesforce Admin and basic Apex and LWC concepts.",
    ],
  },
  {
    title: "Artificial Intelligence Intern",
    company_name: "Microsoft (Edunet Foundation & AICTE)",
    icon: EDUNET,
    iconBg: "#1F2937",
    date: "Apr 2025 - May 2025",
    points: [
      "Completed a 4-week internship on Foundations of Artificial Intelligence under a Microsoft initiative.",
      "Learned core concepts of Machine Learning, Deep Learning, supervised and unsupervised learning.",
      "Worked on hands-on projects involving data preprocessing, model training, and evaluation techniques.",
      "Explored Microsoft Azure AI tools including Custom Vision and basic AI services.",
      "Participated in mentor-guided sessions, industry masterclasses, and real-world problem solving.",
      "Built a project demonstrating practical application of AI concepts and improved analytical skills.",
    ],
  },
  {
    title: "Geodata Processing using Machine Learning",
    company_name: "ISRO (IIRS Dehradun)",
    icon: ISRO,
    iconBg: "#1F2937",
    date: "Mar 2025",
    points: [
      "Learned geospatial data processing using Python and machine learning.",
      "Worked on remote sensing data and geodata analysis techniques.",
      "Applied ML concepts to real-world geospatial datasets.",
    ],
  },
];

export const resumeUrl =
  "https://drive.google.com/file/d/1TuRVhUbJ5A7uhiCzmYMH6hK_aVup206Y/view?usp=sharing";

export const socialLinks = [
  { id: "github", label: "GitHub", url: "https://github.com/hariom710" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/hariombalang/" },
  { id: "leetcode", label: "LeetCode", url: "https://leetcode.com/u/hariom71/" },
  { id: "twitter", label: "X (Twitter)", url: "https://x.com/harry_b38816" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/hariom_itself/" },
];

export const educations = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Technology",
    institution: "Yeshwantrao Chavan College of Engineering (YCCE), Nagpur",
    year: "2022 – 2026",
    score: "CGPA: 8.05 / 10",
    icon: "🎓",
    color: "from-[#4285F4] to-[#34A853]",
    glowColor: "#4285F4",
    highlights: ["Computer Technology", "RTMNU University"],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    field: "PCM + Computer Science",
    institution: "Jawahar Navodaya Vidyalaya, Washim",
    year: "2019 – 2021",
    score: "88%",
    icon: "📘",
    color: "from-[#EA4335] to-[#FBBC05]",
    glowColor: "#EA4335",
    highlights: ["PCM + Computer Science", "CBSE Board"],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    field: "General Studies",
    institution: "Jawahar Navodaya Vidyalaya, Washim",
    year: "2019",
    score: "94.00%",
    icon: "📗",
    color: "from-[#FBBC05] to-[#34A853]",
    glowColor: "#34A853",
    highlights: ["All Subjects", "CBSE Board"],
  },
];

export const codingProfiles = [
  {
    id: "github",
    name: "GitHub",
    username: "hariom710",
    url: "https://github.com/hariom710",
    color: "#f0f6fc",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    username: "hariom71",
    url: "https://leetcode.com/u/hariom71/",
    color: "#FFA116",
  },
  {
    id: "codechef",
    name: "CodeChef",
    username: "hariom710",
    url: "https://www.codechef.com/users/hariom710",
    color: "#5B4638",
  },
  {
    id: "codeforces",
    name: "Codeforces",
    username: "hariom017",
    url: "https://codeforces.com/profile/hariom017",
    color: "#1F8ACB",
  },
];

const projects = [
  {
    name: "EVOptima – Smart EV Charging Demand Prediction System",
    role: "ML & Backend Case Study",
    problem:
      "Charging infrastructure operators need reliable short-term demand forecasts from historical usage patterns to balance station utilization and energy planning.",
    architecture:
      "Django backend integrated with real-time data pipelines running XGBoost, Random Forest, and Linear Regression forecasting models.",
    highlights: [
      "Forecasted station-level charging demand across historical datasets",
      "Combined tree-based and regression baselines inside a scalable Django service",
      "Patent filed for the proposed system",
    ],
    description:
      "Developed an intelligent EV charging demand prediction system using Machine Learning models like XGBoost, Random Forest, and Linear Regression. The platform analyzes historical charging data to forecast demand, optimize station usage, and improve energy efficiency. Built with Django backend and integrated with real-time data handling, enabling scalable deployment and smart decision-making for EV infrastructure. Patent filed for the proposed system.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "django",
        color: "green-text-gradient",
      },
      {
        name: "machine-learning",
        color: "pink-text-gradient",
      },
      {
        name: "xgboost",
        color: "blue-text-gradient",
      },
      {
        name: "random-forest",
        color: "green-text-gradient",
      },
      {
        name: "data-analysis",
        color: "orange-text-gradient",
      },
    ],
    image: evoptima,
    source_code_link: "https://github.com/hariom710/EVOptima.git",
    live_demo_link: "",
  },
  {
    name: "GloriousSafari – Adventure Travel & Safari Booking Website",
    role: "Frontend & UX Case Study",
    problem:
      "Travelers exploring wildlife safaris need structured itinerary discovery, curated destination views, and intuitive navigation across desktop and mobile devices.",
    architecture:
      "Responsive semantic HTML, CSS, and JavaScript web application with structured package views and interactive trip exploration controls.",
    highlights: [
      "Structured destination catalog and day-by-day safari itineraries",
      "Responsive layout tailored for desktop and mobile browsers",
      "Interactive package browsing and navigation flow",
    ],
    description:
      "Designed and developed a visually rich and user-friendly safari tour website showcasing curated travel packages, wildlife destinations, and detailed itineraries. Features include interactive UI, smooth navigation, high-quality visuals, and structured content for seamless trip exploration and planning. Built using HTML, CSS, and JavaScript with a focus on responsive design and engaging user experience.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
      {
        name: "responsive-design",
        color: "orange-text-gradient",
      },
      {
        name: "ui-ux",
        color: "yellow-text-gradient",
      },
    ],
    image: safari,
    source_code_link: "https://github.com/hariom710/GloriousSafari.com.git",
    live_demo_link: "https://drive.google.com/file/d/14LQx9Ywg6ay5bqCQ549zMuFUHZbKaybC/view?usp=sharing",
  },
  {
    name: "Crypto Manager – Data-Driven Crypto Portfolio Management System",
    role: "Quantitative Analytics & Backend Case Study",
    problem:
      "Volatile cryptocurrency portfolios require structured return/risk tracking, allocation rules, stress testing, and proactive threshold alerts.",
    architecture:
      "Modular Python engine backed by SQLite storage, parallel processing workers, automated email alerting, and Linear Regression forecasting.",
    highlights: [
      "Implemented Risk-Parity, Sharpe, and Momentum allocation strategies",
      "Added scenario stress testing, parallel computation, and risk-check email alerts",
      "Persisted structured market/portfolio state in SQLite",
    ],
    description:
      "Built a comprehensive cryptocurrency portfolio management system using Python, combining financial modeling, database management, and predictive analytics. Implemented portfolio return and risk calculations, rule-based allocation strategies (Risk-Parity, Sharpe, Momentum), and stress testing under different market conditions. Integrated SQLite for structured data storage, parallel processing for faster computations, and a risk-checking engine with automated email alerts. Also developed a prediction module using Linear Regression to forecast portfolio performance, forming a scalable foundation for AI-driven investment systems.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "sqlite",
        color: "green-text-gradient",
      },
      {
        name: "machine-learning",
        color: "pink-text-gradient",
      },
      {
        name: "data-analysis",
        color: "orange-text-gradient",
      },
      {
        name: "parallel-computing",
        color: "yellow-text-gradient",
      },
      {
        name: "finance",
        color: "blue-text-gradient",
      },
    ],
    image: crypto,
    source_code_link: "https://github.com/hariom710/Crypto_Manager.git",
    live_demo_link: "https://drive.google.com/file/d/14LQx9Ywg6ay5bqCQ549zMuFUHZbKaybC/view?usp=sharing",
  },
];

const certificates = [
  {
    name: "Geodata Processing using Python and Machine Learning",
    category: "Technical Training",
    issuer: "ISRO (Indian Space Research Organisation)",
    date: "Feb 2025",
    description:
      "Completed an online course conducted by ISRO on Geodata Processing using Python and Machine Learning, covering geospatial data analysis and ML applications.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "machine-learning", color: "green-text-gradient" },
      { name: "geodata", color: "pink-text-gradient" },
    ],
    image: ISRO,
    credential_link: "https://drive.google.com/drive/folders/1-TCV39xQy2FDxAtcdr4qD7STe7PvYEQZ?usp=sharing",
  },
  {
    name: "Python",
    category: "Certification",
    issuer: "HackerRank",
    date: "Aug 2023",
    description:
      "Earned HackerRank Python certification, validating proficiency in Python programming including data structures, algorithms, and problem-solving skills.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "algorithms", color: "green-text-gradient" },
      { name: "data-structures", color: "pink-text-gradient" },
    ],
    image: HACKERRANK,
    credential_link: "https://drive.google.com/drive/folders/1-TCV39xQy2FDxAtcdr4qD7STe7PvYEQZ?usp=sharing",
  },
  {
    name: "Ethical Hacking Essentials (EHE)",
    category: "Course Credential",
    issuer: "EC-Council (Coursera)",
    date: "Mar 2025",
    description:
      "Completed the Ethical Hacking Essentials course by EC-Council, covering cybersecurity fundamentals, ethical hacking techniques, network security, and threat analysis.",
    tags: [
      { name: "cybersecurity", color: "blue-text-gradient" },
      { name: "ethical-hacking", color: "green-text-gradient" },
      { name: "network-security", color: "pink-text-gradient" },
    ],
    image: EC_COUNCIL,
    credential_link: "https://drive.google.com/drive/folders/1-TCV39xQy2FDxAtcdr4qD7STe7PvYEQZ?usp=sharing",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    category: "Cloud & AI Certification",
    issuer: "Oracle",
    date: "Oct 2025",
    description:
      "Earned the Oracle Cloud Infrastructure AI Foundations Associate certification, demonstrating knowledge of AI/ML concepts, OCI AI services, and generative AI fundamentals.",
    tags: [
      { name: "OCI", color: "blue-text-gradient" },
      { name: "AI/ML", color: "green-text-gradient" },
      { name: "cloud", color: "pink-text-gradient" },
    ],
    image: ORACLE1,
    credential_link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=1E2537929388E2ED5D7BF349A13F348738DD130E888DB7DBD2D1BCB548D8D6F3",
  },
  {
    name: "Salesforce AI Agent Developer Track",
    category: "Technical Training",
    issuer: "SmartBridge Educational Services",
    date: "Jan 2026",
    description:
      "Completed the LastMile Program – Salesforce AI Agent Developer Track, gaining hands-on experience in Salesforce development, AI integration, and building industry-ready CRM solutions.",
    tags: [
      { name: "salesforce", color: "blue-text-gradient" },
      { name: "ai", color: "green-text-gradient" },
      { name: "crm", color: "pink-text-gradient" },
    ],
    image: SMARTBRIDGE,
    credential_link: "https://drive.google.com/drive/folders/1-TCV39xQy2FDxAtcdr4qD7STe7PvYEQZ?usp=sharing",
  },
  {
    name: "Python And Django Framework And HTML 5 Stack Complete Course",
    category: "Course Credential",
    issuer: "Udemy",
    date: "Feb 2026",
    description:
      "Completed a comprehensive course on Python, Django framework, and HTML5 covering full-stack web development, backend APIs, and dynamic web applications.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "django", color: "green-text-gradient" },
      { name: "html5", color: "pink-text-gradient" },
    ],
    image: DJANGO,
    credential_link: "https://drive.google.com/drive/folders/1-TCV39xQy2FDxAtcdr4qD7STe7PvYEQZ?usp=sharing",
  },
  {
    name: "Regional Level Kho-Kho Competition",
    category: "Extracurricular",
    issuer: "Navodaya Vidyalaya Samiti",
    date: "Aug 2018",
    description:
      "Participated in the Regional Level Kho-Kho Meet 2018 representing Jawahar Navodaya Vidyalaya, demonstrating teamwork, discipline, and competitive sportsmanship.",
    tags: [
      { name: "sports", color: "blue-text-gradient" },
      { name: "teamwork", color: "green-text-gradient" },
      { name: "kho-kho", color: "pink-text-gradient" },
    ],
    image: SPORT,
    credential_link: "https://drive.google.com/drive/folders/1-TCV39xQy2FDxAtcdr4qD7STe7PvYEQZ?usp=sharing",
  },
  {
    name: "Python Foundation Certification",
    category: "Certification",
    issuer: "Infosys Springboard",
    date: "Jun 2025",
    description:
      "Completed the Python Foundation Certification by Infosys Springboard, covering core Python concepts, problem-solving, and programming fundamentals.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "programming", color: "green-text-gradient" },
      { name: "fundamentals", color: "pink-text-gradient" },
    ],
    image: INFOSYS,
    credential_link: "https://drive.google.com/drive/folders/1-TCV39xQy2FDxAtcdr4qD7STe7PvYEQZ?usp=sharing",
  },
];

export { services, technologies, experiences, projects, certificates };
