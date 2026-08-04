/* ============================================================
   PORTFOLIO DATA
   ------------------------------------------------------------
   Edit ONLY this file to update your portfolio's content.
   Do not touch index.html or script.js for content changes —
   everything on the page is generated from the object below.

   TIP: Keep the commas between items. If you add a new item to
   a list (education, certificates, skills, projects, hobbies),
   copy an existing block, paste it above the closing "]" and
   fill in your own details.
   ============================================================ */

const portfolioData = {

  /* -------------------- 1. PERSONAL INFO -------------------- */
  personal: {
    name: "Your Name",
    initials: "YN",                       // shown in the nav logo
    role: "Computer Engineering Student",
    college: "MIT Alandi, Pune",
    tagline: "I build things at the edge of hardware and software.",
    bio: "I'm a Computer Engineering student at MIT Alandi, Pune, interested in software development, systems design and building things that solve real problems. I enjoy learning new technologies, contributing to projects, and turning ideas into working code.",
    location: "Pune, Maharashtra, India",
    email: "youremail@example.com",
    phone: "+91 00000 00000",
    resumeLink: "assets/resume/resume.pdf",   // drop your resume PDF in assets/resume/
    photo: "assets/images/profile.jpg",       // drop your photo in assets/images/
    social: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      instagram: "https://instagram.com/yourusername",
      twitter: "https://twitter.com/yourusername",
      leetcode: "https://leetcode.com/yourusername"
    }
  },

  /* -------------------- 2. EDUCATION -------------------- */
  education: [
    {
      degree: "B.Tech in Computer Engineering",
      institute: "MIT Alandi, Pune",
      duration: "2023 — 2027",
      score: "CGPA: 0.00 / 10",
      description: "Core coursework in data structures, algorithms, computer networks, operating systems, database management and software engineering."
    },
    {
      degree: "Higher Secondary Education (12th)",
      institute: "Your Junior College",
      duration: "2021 — 2023",
      score: "Percentage: 00.00%",
      description: "Science stream with Physics, Chemistry, Mathematics."
    },
    {
      degree: "Secondary Education (10th)",
      institute: "Your School",
      duration: "2020 — 2021",
      score: "Percentage: 00.00%",
      description: "Completed schooling with distinction."
    }
  ],

  /* -------------------- 3. CERTIFICATES -------------------- */
  certificates: [
    {
      title: "Certificate Name",
      issuer: "Issuing Platform / Organization",
      date: "2025",
      link: "#",                      // link to credential, or "#" if none
      image: "assets/certificates/cert1.jpg"
    },
    {
      title: "Certificate Name",
      issuer: "Issuing Platform / Organization",
      date: "2025",
      link: "#",
      image: "assets/certificates/cert2.jpg"
    },
    {
      title: "Certificate Name",
      issuer: "Issuing Platform / Organization",
      date: "2024",
      link: "#",
      image: "assets/certificates/cert3.jpg"
    }
  ],

  /* -------------------- 4. SKILLS -------------------- */
  skills: {
    languages: ["C", "C++", "Java", "Python", "JavaScript"],
    webAndTools: ["HTML5", "CSS3", "React", "Node.js", "Git & GitHub"],
    concepts: ["Data Structures", "Algorithms", "OOP", "DBMS", "Computer Networks"],
    software: ["VS Code", "Figma", "MS Office", "Linux"]
  },

  /* -------------------- 5. PROJECTS -------------------- */
  projects: [
    {
      title: "Project One",
      description: "One or two lines describing what the project does, the problem it solves, and your role in building it.",
      tech: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/yourusername/project-one",
      live: "#",
      image: "assets/images/project1.jpg"
    },
    {
      title: "Project Two",
      description: "One or two lines describing what the project does, the problem it solves, and your role in building it.",
      tech: ["Python", "Flask", "SQLite"],
      github: "https://github.com/yourusername/project-two",
      live: "#",
      image: "assets/images/project2.jpg"
    },
    {
      title: "Project Three",
      description: "One or two lines describing what the project does, the problem it solves, and your role in building it.",
      tech: ["C++", "DSA"],
      github: "https://github.com/yourusername/project-three",
      live: "#",
      image: "assets/images/project3.jpg"
    }
  ],

  /* -------------------- 6. HOBBIES -------------------- */
  hobbies: [
    { name: "Coding", icon: "code", description: "Building side projects and solving problems for fun." },
    { name: "Gaming", icon: "gamepad", description: "Strategy and competitive games." },
    { name: "Music", icon: "music", description: "Listening to and discovering new artists." },
    { name: "Reading", icon: "book", description: "Tech blogs, sci-fi, and self-improvement." },
    { name: "Sketching", icon: "pen", description: "Doodling and digital art in free time." },
    { name: "Cricket", icon: "activity", description: "Playing on weekends with friends." }
  ]

};
