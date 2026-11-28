// Single source of truth for personal details shown on the site.
// Keep this in sync with the resume (public/Mayank_Shekhar_Resume.pdf) and LinkedIn.

export const profile = {
  name: "Mayank Shekhar",
  firstName: "Mayank",
  role: "Software Engineer",
  company: "Ethara AI",
  headline: "Software Engineer · Full Stack (MERN) Developer",
  roles: [
    "Software Engineer @ Ethara AI",
    "Full Stack (MERN) Developer",
    "AI Evaluation Infrastructure",
    "Docker & AWS",
    "Problem Solver",
  ],
  intro:
    "I build containerised evaluation infrastructure for AI coding models at Ethara AI, and ship production-grade, real-time web applications with the MERN stack.",
  location: "Gurugram, Haryana, India",
  email: "mayankshekhar0303@gmail.com",
  phone: "+91 7295 059 168",
  phoneHref: "tel:+917295059168",
  resume: "/Mayank_Shekhar_Resume.pdf",
  portfolioUrl: "https://my-portfolio-7295.netlify.app/",
  photo: "/profile.jpg",
};

export const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mayank-shekhar-44a81328a/",
    icon: "fab fa-linkedin-in",
  },
  { label: "GitHub", href: "https://github.com/Mayank3847", icon: "fab fa-github" },
  { label: "LeetCode", href: "https://leetcode.com/u/Mayank7295/", icon: "fas fa-code" },
  {
    label: "GeeksforGeeks",
    href: "https://www.geeksforgeeks.org/user/mayankshekt8f/",
    icon: "fab fa-gg",
  },
  {
    label: "HackerRank",
    href: "https://www.hackerrank.com/profile/mayankshekhar031",
    icon: "fab fa-hackerrank",
  },
  { label: "Email", href: "mailto:mayankshekhar0303@gmail.com", icon: "fas fa-envelope" },
];

// count: animate from 0 to value when visible; otherwise shown as-is.
export const stats = [
  { value: 16, suffix: "+", label: "Projects built", count: true },
  { value: 100, suffix: "+", label: "DSA problems solved", count: true },
  { value: 2026, suffix: "", label: "B.Tech CSE graduate", count: false },
];

export const techStack = [
  { label: "Java", icon: "fab fa-java" },
  { label: "JavaScript", icon: "fab fa-js" },
  { label: "Python", icon: "fab fa-python" },
  { label: "React", icon: "fab fa-react" },
  { label: "Node.js", icon: "fab fa-node-js" },
  { label: "Express", icon: "fas fa-server" },
  { label: "MongoDB", icon: "fas fa-leaf" },
  { label: "SQL", icon: "fas fa-database" },
  { label: "Docker", icon: "fab fa-docker" },
  { label: "AWS", icon: "fab fa-aws" },
  { label: "Linux", icon: "fab fa-linux" },
  { label: "Git", icon: "fab fa-git-alt" },
  { label: "Socket.io", icon: "fas fa-bolt" },
  { label: "Tailwind CSS", icon: "fas fa-wind" },
  { label: "HTML5", icon: "fab fa-html5" },
  { label: "CSS3", icon: "fab fa-css3-alt" },
];

export const about = {
  paragraphs: [
    "I'm a Software Engineer at Ethara AI in Gurugram, working on the infrastructure used to evaluate AI coding models on real-world software-engineering tasks — reproducible Docker environments, test-validation pipelines and AWS-backed image workflows.",
    "I graduated in B.Tech Computer Science & Engineering from Galgotias University (2026), after a Diploma in CSE. My foundation is Java and Data Structures & Algorithms, and I enjoy logical problem-solving as much as building clean, reliable systems.",
    "Alongside my work I build full-stack applications with React, Node.js, Express and MongoDB — JWT authentication, real-time features with Socket.io and scheduled automation — always with a focus on reliability and clean system design.",
  ],
  facts: [
    { icon: "fas fa-briefcase", label: "Currently", value: "Software Engineer @ Ethara AI" },
    { icon: "fas fa-graduation-cap", label: "Education", value: "B.Tech CSE, Galgotias University" },
    { icon: "fas fa-location-dot", label: "Based in", value: "Gurugram, Haryana, India" },
    { icon: "fas fa-bullseye", label: "Focus", value: "AI evaluation infra & full-stack apps" },
  ],
};

export const experience = [
  {
    role: "Software Engineer",
    company: "Ethara AI",
    legalName: "Green Rider Technology LLP",
    location: "Gurugram, India",
    duration: "May 2026 – Present",
    current: true,
    summary:
      "Building and maintaining the infrastructure used to evaluate AI coding models on real-world issue-resolution tasks.",
    highlights: [
      {
        title: "Evaluation Environments",
        icon: "fab fa-docker",
        points: [
          "Build reproducible, version-pinned Docker environments that recreate real merged pull requests as evaluation tasks for AI coding agents.",
          "Design isolated agent and verifier containers so reference solutions and held-out tests are never reachable by the model under evaluation.",
          "Debug multi-language environment and dependency issues across Python, Rust, JavaScript/TypeScript, Go and Java repositories.",
        ],
      },
      {
        title: "Cloud & Build Pipelines",
        icon: "fas fa-cloud-arrow-up",
        points: [
          "Produce multi-architecture images (linux/amd64 + linux/arm64) with Docker Buildx and manage them on AWS ECR.",
          "Provision AWS EC2 instances for scalable storage and processing of evaluation datasets.",
          "Use Git and GitHub for version control across infrastructure and evaluation codebases.",
        ],
      },
      {
        title: "Testing, Grading & QA",
        icon: "fas fa-vial-circle-check",
        points: [
          "Build containerised test harnesses with Multi-SWE-bench — target tests must fail before the fix and pass after it, with no regressions.",
          "Author weighted grading rubrics with reward criteria and guardrails against test tampering and out-of-scope edits.",
          "Evaluate LLM outputs and agent trajectories with structured RLHF methods, and run quality checks before every task ships.",
        ],
      },
    ],
    tech: [
      "Docker",
      "Docker Buildx",
      "AWS ECR",
      "AWS EC2",
      "Multi-SWE-bench",
      "Python",
      "Linux",
      "Git & GitHub",
      "RLHF Evaluation",
      "LLM Benchmarking",
    ],
  },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    icon: "fas fa-code",
    skills: ["Java", "JavaScript", "Python", "SQL"],
  },
  {
    title: "Frontend Development",
    icon: "fas fa-laptop-code",
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: "fas fa-server",
    skills: ["Node.js", "Express.js", "REST API Development", "MongoDB (Atlas)"],
  },
  {
    title: "DevOps & Tools",
    icon: "fab fa-docker",
    skills: ["Docker", "Docker Buildx", "AWS (ECR, EC2)", "Git & GitHub", "VS Code", "Netlify", "Render"],
  },
  {
    title: "AI/ML & Evaluation",
    icon: "fas fa-robot",
    skills: [
      "Multi-SWE-bench",
      "Test Harness Engineering",
      "RLHF Evaluation",
      "LLM Benchmarking",
      "Prompt Engineering",
      "SFT Dataset Validation",
    ],
  },
  {
    title: "Core CS Fundamentals",
    icon: "fas fa-brain",
    skills: ["DSA", "SDLC", "OOPs", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

export const education = [
  {
    level: "B.Tech",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Galgotias University",
    place: "Greater Noida, Uttar Pradesh",
    duration: "Oct 2023 – Jun 2026",
    score: "CGPA 7.9 / 10",
    details: [
      "Relevant courses: DSA, Java, OOPs, DBMS, Operating Systems, Computer Networks",
      "Top skills: DSA using Java, Full Stack Web Development (MERN)",
    ],
  },
  {
    level: "Diploma",
    degree: "Diploma in Computer Science and Engineering",
    institution: "Government Polytechnic Barauni",
    place: "Begusarai, Bihar",
    duration: "Aug 2020 – Sep 2023",
    score: "CGPA 8.22 / 10",
    details: [
      "Subjects: Web Development, Software Engineering, Python",
      "Captain of the Cricket team, Vice-Captain of the Volleyball team",
    ],
  },
  {
    level: "Class 12",
    degree: "Senior Secondary Education (PCM)",
    institution: "Subhash International School",
    place: "Gaya, Bihar",
    duration: "Jun 2018 – Mar 2020",
    score: "59%",
    details: ["Subjects: Mathematics, Physics, Chemistry"],
  },
  {
    level: "Class 10",
    degree: "Secondary Education",
    institution: "D.A.V. Public School",
    place: "Gaya, Bihar",
    duration: "Apr 2017 – Mar 2018",
    score: "78%",
    details: ["Athlete: middle & long-distance runner (1500m, 3000m)"],
  },
];

export const achievements = [
  {
    icon: "fas fa-certificate",
    title: "Database Programming in SQL",
    org: "Oracle",
    description: "Certified in Database Programming with SQL.",
  },
  {
    icon: "fas fa-trophy",
    title: "Sports Leadership",
    org: "Government Polytechnic Barauni",
    description: "Captain of the Cricket team and Vice-Captain of the Volleyball team.",
  },
  {
    icon: "fas fa-medal",
    title: "Athletics",
    org: "D.A.V. Public School, Gaya",
    description: "Competed as a middle and long-distance runner (1500m, 3000m).",
  },
];

export const interests = [
  {
    icon: "fas fa-book-open",
    title: "Reading Indian Scriptures",
    description:
      "The Ramayana, Mahabharata and other granths — timeless lessons in duty, discipline and decision-making.",
  },
  {
    icon: "fas fa-baseball-bat-ball",
    title: "Cricket",
    description: "Captained my Diploma team — strategy, teamwork and staying calm under pressure.",
  },
  {
    icon: "fas fa-volleyball",
    title: "Volleyball",
    description: "Vice-Captain during my Diploma — quick decisions and on-court coordination.",
  },
  {
    icon: "fas fa-earth-asia",
    title: "Traveling & Exploring",
    description: "Discovering new places and cultures that bring fresh perspectives to my work.",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
