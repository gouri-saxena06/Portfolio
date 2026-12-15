/**
 * Portfolio Configuration & Resume Data for Gouri Saxena
 * Includes all 3 Flagship Resume Systems + all additional public GitHub repositories.
 */
window.PortfolioData = {
  profile: {
    name: "Gouri Saxena",
    initials: "GS",
    headline: "Software Engineer | Full-Stack Development, Cloud Systems & AI Integration",
    tagline:
      "I architect race-free backends, serverless cloud pipelines, and grounded LLM applications—built with clean design patterns and measurable reliability.",
    location: "Bhopal, Madhya Pradesh, India",
    email: "gourisaxena402@gmail.com",
    phone: "+91 975 330 3458",
    availability: "Open to Software Engineering & AI Roles",
    links: {
      github: "https://github.com/gouri-saxena06",
      linkedin: "https://www.linkedin.com/in/gouri-saxena-12591b333/",
      leetcode: "https://leetcode.com/u/gouri_06/"
    }
  },

  metrics: [
    { value: "11", suffix: "+", label: "Public GitHub Projects" },
    { value: "8.83", suffix: "/10", label: "B.Tech CSE CGPA · VIT Bhopal" },
    { value: "2", suffix: "x", label: "IBM & AWS Certified" },
    { value: "Gold", suffix: "", label: "National Kho Kho Medalist" }
  ],

  projects: [
    {
      id: "healthcare-manager",
      category: "ai",
      categories: ["ai", "fullstack"],
      badge: "AI + Full-Stack Healthcare",
      adTagline: "Zero Double-Bookings. AI-Prepared Every Visit.",
      title: "Healthcare Appointment & Follow-up Manager",
      summary:
        "A role-based clinic platform for patients, doctors, and admins with race-free slot locking, Claude-powered clinical briefs, and automated calendar & medication workflows.",
      highlights: [
        "Role-based Patient, Doctor & Admin portals secured with JWT authentication, slot search, booking, cancellation, and leave management.",
        "Two-step slot-hold flow backed by partial unique indexes in SQLite for a race-free booking guarantee without external locks.",
        "Claude API pre-visit urgency briefs & patient-friendly post-visit medication schedules with a 15s timeout + safe fallback.",
        "Automated Google Calendar sync (OAuth 2.0), Nodemailer confirmations, and node-cron medication reminders & notification retries."
      ],
      metrics: [
        { label: "Concurrency", value: "SQLite Partial Unique Index" },
        { label: "AI Reliability", value: "15s Timeout + Safe Fallback" },
        { label: "Automation", value: "OAuth 2.0 + Cron Retries" }
      ],
      stack: [
        "Node.js",
        "Express",
        "SQLite",
        "JWT",
        "Anthropic Claude API",
        "Nodemailer",
        "Google Calendar API",
        "node-cron"
      ],
      accent: "cyan",
      githubUrl: "https://github.com/gouri-saxena06/Healthcare-Appointment",
      liveUrl: "",
      videoUrl: "",
      demoType: "healthcare"
    },
    {
      id: "marketflow",
      category: "fullstack",
      categories: ["ai", "fullstack"],
      badge: "AI Commerce Platform",
      adTagline: "Shop Smarter with Live Catalog AI.",
      title: "Marketflow — AI-Powered E-Commerce Platform",
      summary:
        "A modern full-stack storefront pairing Stripe webhook fulfillment with a Gemini shopping assistant grounded directly in the live product catalog.",
      highlights: [
        "Full-stack React + Vite + Express + PostgreSQL commerce flow with JWT auth and fast searchable product catalog.",
        "Stripe Checkout integration with webhook-driven order fulfillment and verified payment state transitions.",
        "Gemini-powered AI shopping assistant grounded in live inventory to answer buyer queries accurately.",
        "Admin catalog studio with one-click AI product-description generation."
      ],
      metrics: [
        { label: "Payments", value: "Stripe Webhook Fulfillment" },
        { label: "AI Grounding", value: "Live PostgreSQL Catalog" },
        { label: "Admin UX", value: "AI Copy Generator" }
      ],
      stack: [
        "React.js",
        "Vite",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Gemini API",
        "Stripe"
      ],
      accent: "indigo",
      githubUrl: "https://github.com/gouri-saxena06/AI-powered-e-commerce-site",
      liveUrl: "",
      videoUrl: "",
      demoType: "marketflow"
    },
    {
      id: "url-shortener",
      category: "cloud",
      categories: ["cloud", "fullstack", "python"],
      badge: "Serverless Cloud Architecture",
      adTagline: "Low-Latency Serverless Links Without Locks.",
      title: "Distributed URL Shortener",
      summary:
        "A high-throughput serverless shortener built on AWS Lambda, API Gateway, and DynamoDB using optimistic concurrency and pluggable Strategy-pattern encoders.",
      highlights: [
        "Serverless architecture on AWS Lambda + API Gateway + DynamoDB built for low-latency redirects.",
        "DynamoDB conditional writes provide optimistic concurrency, preventing hash collisions without heavy application-level locks.",
        "Pluggable key-generation strategies (Hash-based & Counter-based) via the Strategy design pattern.",
        "Hand-rolled Base62 encoding and clean OOP structure for testable, production-grade maintainability."
      ],
      metrics: [
        { label: "Concurrency", value: "DynamoDB Conditional Writes" },
        { label: "Architecture", value: "Strategy Pattern + Base62" },
        { label: "Infra", value: "100% Serverless AWS" }
      ],
      stack: [
        "AWS Lambda",
        "API Gateway",
        "DynamoDB",
        "Python",
        "Strategy Pattern",
        "Base62"
      ],
      accent: "emerald",
      githubUrl: "https://github.com/gouri-saxena06/url-shortener",
      liveUrl: "",
      videoUrl: "",
      demoType: "shortener"
    }
  ],

  moreProjects: [
    {
      id: "resume-jd-matcher",
      title: "Resume & JD Matcher",
      repoName: "resume-jd-matcher",
      adTagline: "Instant Skill Alignment Between Resumes & Job Descriptions.",
      badge: "AI / NLP · Python",
      categories: ["ai", "python"],
      language: "Python",
      accent: "cyan",
      summary:
        "Python-based resume-to-job-description matching tool designed to surface keyword alignment, missing skills, and role fit quickly.",
      stack: ["Python", "NLP", "Scikit-learn", "Text Matching"],
      metrics: [
        { label: "Language", value: "Python" },
        { label: "Domain", value: "NLP & Hiring Tech" },
        { label: "Repository", value: "gouri-saxena06/resume-jd-matcher" }
      ],
      githubUrl: "https://github.com/gouri-saxena06/resume-jd-matcher",
      liveUrl: "",
      videoUrl: "",
      demoType: "resume-matcher"
    },
    {
      id: "stress-detection-ai",
      title: "Stress Detection Using AI",
      repoName: "Stress-detection-using-AI",
      adTagline: "AI-Driven Stress Signal Analysis & Wellness Insights.",
      badge: "AI / ML · Python",
      categories: ["ai", "python"],
      language: "Python",
      accent: "indigo",
      summary:
        "Machine learning / AI project focused on detecting and classifying stress indicators from user inputs using Python.",
      stack: ["Python", "AI / ML", "Pandas", "Scikit-learn"],
      metrics: [
        { label: "Language", value: "Python" },
        { label: "Domain", value: "AI & Health Tech" },
        { label: "Repository", value: "Stress-detection-using-AI" }
      ],
      githubUrl: "https://github.com/gouri-saxena06/Stress-detection-using-AI",
      liveUrl: "",
      videoUrl: "",
      demoType: "stress-ai"
    },
    {
      id: "bond-pricing",
      title: "Bond Pricing Engine",
      repoName: "Bond-Pricing",
      adTagline: "Quantitative Fixed-Income Valuation in Python.",
      badge: "FinTech · Python",
      categories: ["python"],
      language: "Python",
      accent: "emerald",
      summary:
        "Python financial modeling project for calculating bond prices, coupon cash flows, and yield sensitivity.",
      stack: ["Python", "Quantitative Finance", "Discounted Cash Flow"],
      metrics: [
        { label: "Language", value: "Python" },
        { label: "Domain", value: "Fixed-Income Pricing" },
        { label: "Repository", value: "gouri-saxena06/Bond-Pricing" }
      ],
      githubUrl: "https://github.com/gouri-saxena06/Bond-Pricing",
      liveUrl: "",
      videoUrl: "",
      demoType: "bond-pricing"
    },
    {
      id: "decentralized-voting",
      title: "Decentralized Voting System",
      repoName: "Decentralized-Voting-System",
      adTagline: "Transparent, Tamper-Evident Digital Ballot Experience.",
      badge: "Web3 / Web · HTML",
      categories: ["fullstack", "web"],
      language: "HTML",
      accent: "indigo",
      summary:
        "Interactive web interface for decentralized voting workflows, emphasizing transparent ballot casting and live tally verification.",
      stack: ["HTML5", "CSS3", "JavaScript", "Voting UI"],
      metrics: [
        { label: "Language", value: "HTML / Web" },
        { label: "Domain", value: "Decentralized Governance" },
        { label: "Repository", value: "Decentralized-Voting-System" }
      ],
      githubUrl: "https://github.com/gouri-saxena06/Decentralized-Voting-System",
      liveUrl: "",
      videoUrl: "",
      demoType: "voting"
    },
    {
      id: "taskflow",
      title: "TaskFlow",
      repoName: "TaskFlow",
      adTagline: "Streamlined Task Tracking & Daily Workflow Clarity.",
      badge: "Productivity · HTML",
      categories: ["fullstack", "web"],
      language: "HTML",
      accent: "cyan",
      summary:
        "Clean web productivity application built for organizing tasks, tracking workflow progress, and staying focused.",
      stack: ["HTML5", "CSS3", "JavaScript"],
      metrics: [
        { label: "Language", value: "HTML / Web" },
        { label: "Domain", value: "Productivity App" },
        { label: "Repository", value: "gouri-saxena06/TaskFlow" }
      ],
      githubUrl: "https://github.com/gouri-saxena06/TaskFlow",
      liveUrl: "",
      videoUrl: "",
      demoType: "taskflow"
    },
    {
      id: "my-medi-guide",
      title: "My Medi Guide",
      repoName: "My-Medi-guide",
      adTagline: "Accessible Medical Guidance at Your Fingertips.",
      badge: "HealthTech · HTML",
      categories: ["web"],
      language: "HTML",
      accent: "emerald",
      summary:
        "Web-based medical guide designed to present structured health reference information cleanly and responsively.",
      stack: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
      metrics: [
        { label: "Language", value: "HTML / Web" },
        { label: "Domain", value: "Healthcare Reference" },
        { label: "Repository", value: "gouri-saxena06/My-Medi-guide" }
      ],
      githubUrl: "https://github.com/gouri-saxena06/My-Medi-guide",
      liveUrl: "",
      videoUrl: "",
      demoType: "medi-guide"
    },
    {
      id: "digital-nurture-javafse",
      title: "Digital Nurture — Java FSE",
      repoName: "Digital-Nurture-JavaFSE",
      adTagline: "Full-Stack Engineering Foundations & Practical Modules.",
      badge: "Full-Stack · JavaScript",
      categories: ["fullstack", "web"],
      language: "JavaScript",
      accent: "indigo",
      summary:
        "Hands-on repository from the Digital Nurture Java Full-Stack Engineering program covering core web and application modules.",
      stack: ["JavaScript", "Java", "HTML5", "CSS3"],
      metrics: [
        { label: "Language", value: "JavaScript" },
        { label: "Domain", value: "Full-Stack Engineering" },
        { label: "Repository", value: "Digital-Nurture-JavaFSE" }
      ],
      githubUrl: "https://github.com/gouri-saxena06/Digital-Nurture-JavaFSE",
      liveUrl: "",
      videoUrl: "",
      demoType: "java-fse"
    },
    {
      id: "portfolio-repo",
      title: "Personal Portfolio Site",
      repoName: "Portfolio",
      adTagline: "Interactive Showcase of Engineering & Product Craft.",
      badge: "Web · HTML",
      categories: ["web"],
      language: "HTML",
      accent: "cyan",
      summary:
        "Personal developer portfolio web repository presenting skills, experience, and interactive project showcases.",
      stack: ["HTML5", "CSS3", "JavaScript"],
      metrics: [
        { label: "Language", value: "HTML / Web" },
        { label: "Domain", value: "Developer Brand" },
        { label: "Repository", value: "gouri-saxena06/Portfolio" }
      ],
      githubUrl: "https://github.com/gouri-saxena06/Portfolio",
      liveUrl: "",
      videoUrl: "",
      demoType: "portfolio-meta"
    }
  ],

  experience: [
    {
      role: "Software Developer Intern",
      company: "TECHNTARA Pvt. Ltd.",
      period: "Apr 2026 – Jun 2026",
      type: "Internship",
      bullets: [
        "Built and maintained user authentication modules (login and registration) and responsive, cross-device web pages using HTML/CSS, improving product usability.",
        "Designed, tested, and debugged RESTful APIs for user registration, login, and account management using Postman for systematic API testing.",
        "Integrated third-party verification services to strengthen user authentication and account validation.",
        "Diagnosed and resolved transaction-processing defects on a live gaming platform via log and database analysis, restoring accurate credit and balance updates.",
        "Collaborated with senior engineers across the SDLC using Git and Agile workflows, participating in code reviews to ship reliable feature updates and bug fixes."
      ],
      tags: ["HTML5", "CSS3", "RESTful APIs", "Postman", "Auth", "Log & DB Debugging", "Git / Agile"]
    }
  ],

  skillGroups: [
    {
      title: "Languages",
      icon: "code",
      skills: ["Java", "Python", "JavaScript", "SQL"]
    },
    {
      title: "Frontend",
      icon: "layout",
      skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Vite"]
    },
    {
      title: "Backend & APIs",
      icon: "server",
      skills: ["Node.js", "Express", "RESTful APIs", "JWT Auth", "Stripe"]
    },
    {
      title: "Databases",
      icon: "database",
      skills: ["PostgreSQL", "MySQL", "SQLite", "DynamoDB"]
    },
    {
      title: "Cloud & Serverless",
      icon: "cloud",
      skills: ["AWS Lambda", "API Gateway", "DynamoDB", "OAuth 2.0"]
    },
    {
      title: "AI / ML & LLMs",
      icon: "sparkles",
      skills: [
        "LangChain",
        "OpenAI API",
        "Gemini API",
        "Claude API",
        "Prompt Engineering",
        "Scikit-learn",
        "Pandas",
        "NLP"
      ]
    }
  ],

  education: {
    institution: "Vellore Institute of Technology, Bhopal",
    degree: "B.Tech, Computer Science Engineering (E-Commerce Technology)",
    period: "2023 – 2027",
    cgpa: "8.83 / 10"
  },

  certifications: [
    {
      title: "Generative AI Using IBM Watsonx",
      issuer: "IBM",
      date: "Jun 2025",
      badge: "AI Certification"
    },
    {
      title: "AWS Technical Essentials",
      issuer: "Amazon Web Services",
      date: "Sep 2025",
      badge: "Cloud Certification"
    },
    {
      title: "Gold Medalist — National Kho Kho Championship",
      issuer: "National-Level Athlete",
      date: "Achievement",
      badge: "Leadership & Athletics"
    }
  ]
};
