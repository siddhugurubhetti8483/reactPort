import OraHRM from "../assets/Images/orangeHRM.png";
import TutorialsNinja from "../assets/Images/tutorialsninja-Ecommerce.png";
import SauceDemo from "../assets/Images/SauceDemo.png";

// ============================================================
//  PERSONAL DATA FILE — Edit this file to update your portfolio
// ============================================================

export const personalInfo = {
  name: "Siddharam Gurubhetti",
  initials: "SG",
  tagline:
    "Passionate software developer with expertise in DotNet development, test automation, and quality assurance.",
  location: "Pune, India",
  experience: "1+ Years",
  specialization: "Backend & Testing",
  certificationCount: "2+",
  email: "siddhugurubhetti@gmail.com",
  phone: "+91 7218583823",
  linkedin: "https://www.linkedin.com/in/siddharam-guru/",
  linkedinDisplay: "linkedin.com/in/siddharam-guru/",
  github: "https://github.com/siddhugurubhetti8483",
  githubDisplay: "github.com/siddhugurubhetti8483",
  resumeUrl: "resume.pdf",
  profileImage: "/Images/profileImg.png",
  aboutText: `a passionate Backend Developer and QA Automation Engineer with hands-on experience
    in building user-friendly web applications and ensuring their quality through manual and
    automated testing. I enjoy working with technologies combining development and testing to
    deliver reliable solutions. I believe in writing clean, maintainable code, solving
    real-world problems, and continuously upgrading my skills and contribute to impactful
    projects that make a difference.`,
};

export const typingTexts = [
  "QA Automation Engineer",
  "Backend Developer",
  "Manual & Automation Testing",
  "Software Engineer in Test",
  "API & Database Testing",
  "Problem Solver",
];

export const education = [
  {
    degree: "Software Development Engineer in Test",
    institute: "Masai School, Bengaluru",
    duration: "03/2025 – Present",
    location: "Bengaluru, India",
    percentage: null,
    current: true,
  },
  {
    degree: "B-Tech in Mechanical Engineering",
    institute: "Brahmdevdada Mane Institute of Technology, Solapur",
    duration: "06/2022",
    location: "Solapur, India",
    percentage: "71.3%",
    current: false,
  },
  {
    degree: "Diploma in Mechanical Engineering",
    institute: "A.G. Patil Polytechnic Institute, Solapur",
    duration: "06/2019",
    location: "Solapur, India",
    percentage: "62.3%",
    current: false,
  },
];

export const skills = [
  {
    icon: "fas fa-code",
    title: "Programming Languages",
    items: [
      { icon: "fab fa-java", label: "Java" },
      { icon: "fab fa-js-square", label: "JavaScript" },
      { icon: "fas fa-code", label: "C#" },
      { icon: "fab fa-html5", label: "HTML" },
      { icon: "fab fa-css3", label: "CSS" },
    ],
  },
  {
    icon: "fas fa-cube",
    title: "Frameworks & Libraries",
    items: [
      { icon: "fab fa-microsoft", label: ".NET Framework" },
      { icon: "fas fa-database", label: "ADO.NET" },
      { icon: "fas fa-layer-group", label: "Entity Framework" },
      { icon: "fas fa-code", label: "LINQ" },
      { icon: "fas fa-vial", label: "Cypress" },
      { icon: "fas fa-cogs", label: "Selenium" },
    ],
  },
  {
    icon: "fas fa-tools",
    title: "Tools & Platforms",
    items: [
      { icon: "fab fa-git-alt", label: "Git" },
      { icon: "fab fa-github", label: "GitHub" },
      { icon: "fab fa-aws", label: "AWS" },
      { icon: "fas fa-wave-square", label: "Apache JMeter" },
      { icon: "fas fa-bolt", label: "Postman" },
    ],
  },
  {
    icon: "fas fa-database",
    title: "Databases",
    items: [
      { icon: "fas fa-database", label: "MySQL" },
      { icon: "fas fa-database", label: "SQL Server" },
      { icon: "fas fa-cogs", label: "Stored Procedures" },
    ],
  },
  {
    icon: "fas fa-vial",
    title: "Testing & QA",
    items: [
      { icon: "fas fa-hand-paper", label: "Manual Testing" },
      { icon: "fas fa-exchange-alt", label: "API Testing" },
      { icon: "fas fa-edit", label: "Test Case Design" },
      {
        icon: "fas fa-cogs",
        label: "Automation Testing (Cypress, Selenium WebDriver)",
      },
    ],
  },
  {
    icon: "fas fa-user-check",
    title: "Soft Skills",
    items: [
      { icon: "fas fa-lightbulb", label: "Problem-solving" },
      { icon: "fas fa-handshake", label: "Team Collaboration" },
      { icon: "fas fa-rocket", label: "Fast Learner" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    category: "automation",
    img: OraHRM,
    title: "Employee Management System Automation",
    desc: "Automated OrangeHRM site covering login, employee, and admin workflows.",
    tech: "Selenium, TestNG, POM, Maven, Extent Reports",
    codeLink:
      "https://github.com/siddhugurubhetti8483/OrangeHRM-Selenium-Automation.git",
    docLink:
      "https://github.com/siddhugurubhetti8483/OrangeHRM-Selenium-Automation/blob/main/README.md",
  },
  {
    id: 2,
    category: "automation",
    img: TutorialsNinja,
    title: "TutorialsNinja E-Commerce site",
    desc: "Built Cypress test automation for TutorialsNinja E-commerce site covering all functions.",
    tech: "Cypress, JavaScript, POM, Mocha + Chai, Excel/PDF",
    codeLink:
      "https://github.com/siddhugurubhetti8483/tutorialsninja-ecommerce-tests_Cypress",
    docLink:
      "https://github.com/siddhugurubhetti8483/tutorialsninja-ecommerce-tests_Cypress",
  },
  {
    id: 3,
    category: "automation",
    img: SauceDemo,
    title: "Swag Labs E-Commerce site",
    desc: "Automated the SauceDemo (Swag Labs) site using Selenium to validate login, product, cart, and checkout workflows.",
    tech: "Selenium WebDriver, TestNG, POM, Extent Reports, Maven, Git",
    codeLink: "https://github.com/siddhugurubhetti8483/saucedemo-selenium",
    docLink:
      "https://github.com/siddhugurubhetti8483/saucedemo-selenium/blob/main/README.md",
  },
];

export const projectFilters = ["all", "frontend", "testing", "automation"];

export const experiences = [
  {
    id: 1,
    title: "Software Development Engineer in Test",
    company: "Masai School, Bengaluru",
    sub: "Personal Projects",
    date: "Mar 2025 - Present",
    points: [
      "Hands-on experience with 10+ academic and real-time projects covering automation and testing",
      "Automated end-to-end test scenarios using Selenium and Cypress",
      "Performed API Testing with Postman and load testing with JMeter",
      "Conducted security testing using Burp Suite for vulnerability detection",
    ],
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Newvision Softcom & Consultancy Private Ltd.",
    sub: null,
    date: "Aug 2022 - Nov 2023",
    points: [
      "Developed and maintained RESTful APIs using ASP.NET Core Web API and C#",
      "Optimized database queries and stored procedures using MSSQL and MySQL",
      "Participated in unit testing, bug fixing, and code reviews to maintain code quality",
    ],
  },
  {
    id: 3,
    title: "Software Engineer",
    company: "Newvision Softcom & Consultancy Private Ltd.",
    sub: "Deloitte Project",
    date: "Feb 2023 - Jul 2023",
    points: [
      'Developed the "Deloitte Confidential Information Protection Platform (DCIPP)" with secure API endpoints.',
      "Designed and optimized database queries to handle large datasets efficiently.",
      "Wrote unit tests and fixed bugs to improve reliability.",
    ],
  },
];

export const certifications = [
  {
    id: 1,
    title: "Azure Fundamental",
    issuer: "Microsoft Certified",
    year: "2022",
    link: "https://drive.google.com/file/d/1wB2AMC0Ot82IJVSy37zioo7MvZYGyk7j/view",
  },
  {
    id: 2,
    title: "Asp.Net Core Web API",
    issuer: "Udemy Certified",
    year: "2025",
    link: "https://drive.google.com/file/d/18FTSJbpt0FwRCWamonwHBx5h5vvgEFGh/view",
  },
];

export const chatbotResponses = [
  {
    keywords: ["hi", "hello", "hey"],
    response: "Hello! How can I help you today?",
  },
  {
    keywords: ["project"],
    response:
      "I've worked on various projects including e-commerce dashboards, test automation frameworks, and more. Check the Projects section!",
  },
  {
    keywords: ["skill"],
    response:
      "My skills include JavaScript, Java, C#, Selenium, Cypress, and more. See the Skills section for details.",
  },
  {
    keywords: ["contact", "email", "reach"],
    response: `You can reach me via email at ${personalInfo.email} or through LinkedIn.`,
  },
  {
    keywords: ["resume", "cv", "download"],
    response:
      "You can download my resume using the download button on the page!",
  },
  {
    keywords: ["experience", "work"],
    response:
      "I have 1+ years of experience as a Backend Developer and am currently training as an SDET at Masai School.",
  },
];

export const sphereIcons = [
  "fab fa-html5",
  "fab fa-css3",
  "fab fa-js",
  "fab fa-react",
  "fab fa-node-js",
  "fab fa-git",
  "fab fa-npm",
  "fab fa-microsoft",
  "fab fa-java",
  "fab fa-python",
  "fab fa-aws",
  "fab fa-docker",
  "fab fa-github",
  "fas fa-database",
  "fas fa-code",
  "fas fa-cloud",
  "fas fa-server",
  "fas fa-mobile",
  "fas fa-bolt",
  "fas fa-cogs",
];
