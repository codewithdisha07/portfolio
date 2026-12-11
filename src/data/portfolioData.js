/**
 * AIVERSE — Portfolio Data for Disha Chalwadi
 * ---------------------------------------------------------------------------
 * Populated from Disha Chalwadi's resume.
 * Optional social/repo URLs (GitHub, LinkedIn, HackerRank, Live Demos) can be
 * added whenever ready — empty strings are safely omitted in the UI.
 */

export const PROFILE = {
  name: 'Disha Chalwadi',
  greeting: "HEY, I'M DISHA CHALWADI",
  headline: 'Welcome to my digital universe.',
  subtitle: 'Aspiring Software Developer | Full-Stack Web, AI Projects & Cybersecurity',
  roleTitle: 'Aspiring Software Developer',
  location: 'Thane, Maharashtra',
  availability: 'Seeking a Software Development Internship',
  bioShort:
    'Information Technology student with a Computer Technology diploma, building full-stack web applications and AI-based projects in JavaScript, TypeScript, Java and SQL. Hands-on cybersecurity internship experience and an active member of the Cybersecurity Club, seeking a software development internship to build reliable, secure applications.',
  bioExtended: [
    'Currently pursuing a Bachelor of Engineering (B.E.) in Information Technology at A. P. Shah Institute of Technology, Thane (2025 – 2028), building on a Diploma in Computer Technology from Government Polytechnic Thane (87.80%).',
    'Focused on combining full-stack engineering (React, TypeScript, FastAPI, Node.js, SQL) with applied machine learning (scikit-learn, LightGBM, SHAP, Gemini API) and practical cybersecurity fundamentals.',
  ],
  goals: [
    'Secure a software development internship to build reliable, secure applications and grow through real-world engineering work.',
    'Continue shipping end-to-end full-stack and AI-powered systems with measurable real-world impact.',
    'Contribute to cybersecurity initiatives and technical events through the APSIT Cybersecurity Club.',
  ],
  interests: [
    'Full-Stack Web Development',
    'Applied AI & Machine Learning',
    'Cybersecurity & Threat Detection',
    'Capture The Flag (CTF) & Technical Events',
  ],
  experience: [
    {
      role: 'Cybersecurity Intern',
      company: 'Ignitech',
      location: 'Thane',
      period: 'Jun 2024 – Jul 2024',
      highlights: [
        'Learned network security fundamentals and how threats are detected.',
        'Assisted with vulnerability analysis and measures to protect systems.',
        'Worked with cybersecurity tools and followed security best practices.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Engineering (B.E.), Information Technology',
      institution: 'A. P. Shah Institute of Technology, Thane',
      period: '2025 – 2028',
      score: 'Ongoing',
      highlights: [
        'Active Member, Cybersecurity Club — helped organise Capture The Flag (CTF), cybersecurity learning roadmap, and Blackbox events.',
      ],
    },
    {
      degree: 'Diploma, Computer Technology',
      institution: 'Government Polytechnic Thane',
      period: '2022 – 2025',
      score: 'Percentage: 87.80%',
      highlights: [
        'Completed core computer technology foundations across programming, DBMS, networking, and software development.',
      ],
    },
    {
      degree: 'Secondary (X), Maharashtra State Board',
      institution: 'J.C.M.M. School',
      period: '2022',
      score: 'Percentage: 93.80%',
      highlights: ['Strong academic foundation with 93.80% board score.'],
    },
  ],
  contact: {
    email: '25204010@apsit.edu.in',
    phone: '+91 8097193303',
    github: 'https://github.com/codewithdisha07',
    hackerrank: 'https://www.hackerrank.com/profile/h25204010',
    linkedin: 'https://www.linkedin.com/in/disha-chalwadi-98a797250/',
  },
};

export const AI_UNIVERSE_DATA = {
  summary:
    'Applied AI & Machine Learning projects spanning local NLP fraud classification (TF-IDF + scikit-learn), explainable time-series traffic forecasting (LightGBM + SHAP), and grounded LLM study tools (Gemini API + IndexedDB).',
  coreFocus: [
    {
      name: 'Python & FastAPI',
      level: 'Core',
      detail: 'Backend ML serving, scheduled live-data polling, Server-Sent Events (SSE), and REST APIs.',
    },
    {
      name: 'scikit-learn & TF-IDF',
      level: 'Applied ML',
      detail: 'Trained & compared Logistic Regression, Linear SVM, Naive Bayes, and Random Forest on 10,000 samples.',
    },
    {
      name: 'LightGBM & SHAP',
      level: 'Forecasting',
      detail: 'Near-real-time traffic congestion forecasting on 40,550 hourly records (MAE 2.34) with SHAP explainability.',
    },
    {
      name: 'Gemini API (Grounded RAG)',
      level: 'Generative AI',
      detail: 'Built StudyCanvas AI assistant answering strictly from student notes with page citations, quizzes, and flashcards.',
    },
  ],
  labModules: [
    {
      title: 'InternShield AI — Fraud & Scam Detection Engine',
      focus: 'Local Supervised ML + Explainable TF-IDF Flags',
      stack: ['Python', 'FastAPI', 'scikit-learn', 'SQLite', 'React'],
      description:
        'Compares 4 ML algorithms on a 10,000-sample dataset with TF-IDF features to detect fake internships, recruiters, and offer letters locally without paid APIs.',
    },
    {
      title: 'Anuman AI — Urban Traffic Forecasting',
      focus: 'Time-Series Gradient Boosting + SHAP',
      stack: ['Python', 'FastAPI', 'LightGBM', 'SHAP', 'React'],
      description:
        'Blends live TomTom traffic and Open-Meteo weather data across 6 Indian cities to predict congestion 15, 30, and 60 minutes ahead (~90% lower error than baseline).',
    },
  ],
};

export const DEVELOPER_CITY_DATA = {
  summary:
    'Multi-language engineering stack spanning systems programming, full-stack web apps, databases, and cybersecurity tooling.',
  districts: [
    {
      id: 'languages',
      name: 'Programming Languages',
      color: '#3b82f6',
      summary:
        'Strong academic and project foundation across object-oriented, systems, scripting, and query languages.',
      skills: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      id: 'web',
      name: 'Web & Frontend',
      color: '#00f0ff',
      summary:
        'Building interactive, responsive interfaces, custom HTML5 Canvas tools, and real-time dashboards.',
      skills: ['HTML', 'CSS3', 'React', 'HTML5 Canvas', 'Full-Stack Web Development'],
    },
    {
      id: 'backend',
      name: 'Backend & Databases',
      color: '#8b5cf6',
      summary:
        'Designing REST & SSE services, relational schemas, authentication flows, and offline client storage.',
      skills: ['FastAPI', 'Node.js', 'DBMS', 'SQL', 'SQLite', 'IndexedDB', 'Server-Sent Events'],
    },
    {
      id: 'cybersecurity',
      name: 'Cybersecurity',
      color: '#ec4899',
      summary:
        'Hands-on internship experience at Ignitech alongside organising CTF and Blackbox events at APSIT.',
      skills: ['Network Security', 'Threat Detection', 'Vulnerability Analysis', 'CTF Events'],
    },
    {
      id: 'tools',
      name: 'Tools & Core Strengths',
      color: '#38bdf8',
      summary:
        'Version control, desktop GUI tooling, and collaborative problem-solving across technical teams.',
      skills: ['Java Swing', 'Git', 'GitHub', 'Analytical Thinking', 'Adaptability', 'Teamwork'],
    },
  ],
};

export const PROJECTS_DATA = [
  {
    id: 'internshield-ai',
    title: 'InternShield AI',
    category: 'AI / Full-Stack Security',
    accent: '#a855f7',
    tagline:
      'Local ML platform detecting fake internship/job offers, recruiters, and offer letters with no paid APIs.',
    description:
      'Built a full-stack platform that detects fake internship and job offers, recruiters and offer letters using a machine learning model trained locally with no paid APIs. Trained and compared 4 algorithms (Logistic Regression, Linear SVM, Naive Bayes, Random Forest) on a 10,000-sample dataset with TF-IDF features, surfacing exact words triggering each flag.',
    technologies: ['Python', 'FastAPI', 'scikit-learn', 'SQLite', 'React'],
    highlights: [
      'Trained and compared 4 ML classifiers on a 10,000-sample TF-IDF dataset.',
      'FastAPI backend with SQLite storage and React dashboard checking domains, MCA CIN, GSTIN, recruiters, and offer letters.',
      'Exports structured Excel verification reports and highlights trigger keywords.',
    ],
    githubUrl: 'https://github.com/codewithdisha07/internshield-ai',
    liveUrl: '',
  },
  {
    id: 'studycanvas-ai',
    title: 'StudyCanvas AI',
    category: 'AI / EdTech Web App',
    accent: '#00f0ff',
    tagline:
      'Offline-capable digital study notebook with HTML5 Canvas engine and a citation-backed Gemini study assistant.',
    description:
      'Built an offline-capable digital study notebook featuring a custom HTML5 Canvas engine (pen, highlighter, eraser, text, pan and zoom), multi-page projects, PDF export, and autosave to IndexedDB. Integrated a Gemini-powered assistant that answers strictly from the student’s own notes with exact page citations.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Gemini API', 'HTML5 Canvas', 'IndexedDB'],
    highlights: [
      'Generates quizzes, flashcards, and revision sheets grounded strictly in user notes with page citations.',
      'Accessibility & engagement suite: voice dictation, read-aloud, handwriting-to-text, Pomodoro timer, activity heatmap, and multiplayer quiz battle.',
      'Full offline persistence via IndexedDB and multi-page PDF export.',
    ],
    githubUrl: 'https://github.com/codewithdisha07/StudyCanvas',
    liveUrl: '',
  },
  {
    id: 'anuman-ai',
    title: 'Anuman AI – Traffic Congestion Forecasting',
    category: 'ML / Real-Time Systems',
    accent: '#3b82f6',
    tagline:
      'Near-real-time traffic forecasting for 6 Indian cities blending TomTom traffic, Open-Meteo weather, LightGBM & SHAP.',
    description:
      'Built a near-real-time traffic forecasting system for 6 Indian cities blending live TomTom traffic and Open-Meteo weather data with a LightGBM model to predict congestion 15, 30, and 60 minutes ahead. Trained on 40,550 hourly records with a time-based split (MAE 2.34, ~90% lower error than baseline) and SHAP explanations.',
    technologies: ['Python', 'FastAPI', 'LightGBM', 'SHAP', 'React', 'SSE'],
    highlights: [
      'Trained LightGBM on 40,550 hourly records achieving MAE 2.34 (~90% error reduction vs. baseline).',
      'FastAPI backend with scheduled polling and live Server-Sent Events (SSE) updates.',
      'Interactive React dashboard featuring heatmaps, route comparisons, congestion alerts, and SHAP explanations.',
    ],
    githubUrl: 'https://github.com/codewithdisha07/Anuman-Ai',
    liveUrl: 'https://anuman-ai-six.vercel.app',
  },
  {
    id: 'car-rental-system',
    title: 'Car Rental System (DriveEase)',
    category: 'Full-Stack Web (Jan 2026 – Feb 2026)',
    accent: '#ec4899',
    tagline:
      'Full-stack vehicle browsing, booking, authentication, wishlist, and booking history web application.',
    description:
      'Built a full-stack web application enabling users to browse, book, and manage rental vehicles. Implemented user authentication, a wishlist, and booking history backed by a structured relational database for users, vehicles, and bookings.',
    technologies: ['Full-Stack Web', 'Authentication', 'Database Design', 'SQL'],
    highlights: [
      'Implemented end-to-end user authentication, wishlist, and booking history workflows.',
      'Designed the relational database schema for users, vehicles, and bookings.',
      'Connected responsive frontend views cleanly to backend APIs.',
    ],
    githubUrl: 'https://github.com/codewithdisha07/DriveEase',
    liveUrl: '',
  },
];

export const ACHIEVEMENTS_DATA = [
  {
    id: 'exp-ignitech',
    type: 'Internship',
    title: 'Cybersecurity Intern — Ignitech',
    issuer: 'Ignitech, Thane',
    date: 'Jun 2024 – Jul 2024',
    detail:
      'Learned network security fundamentals and threat detection, assisted with vulnerability analysis and protection measures, and applied security best practices.',
  },
  {
    id: 'club-apsit',
    type: 'Leadership & Club',
    title: 'Member, Cybersecurity Club',
    issuer: 'A. P. Shah Institute of Technology',
    date: '2025 – Present',
    detail:
      'Helped organise Capture The Flag (CTF) competitions, a cybersecurity learning roadmap, Blackbox events, and technical workshops on emerging technologies.',
  },
  {
    id: 'edu-diploma',
    type: 'Academic Milestone',
    title: 'Diploma in Computer Technology — 87.80%',
    issuer: 'Government Polytechnic Thane',
    date: '2022 – 2025',
    detail:
      'Graduated with 87.80% in Computer Technology before advancing into B.E. Information Technology.',
  },
  {
    id: 'edu-ssc',
    type: 'Academic Milestone',
    title: 'Secondary (X) Board Distinction — 93.80%',
    issuer: 'J.C.M.M. School (Maharashtra State Board)',
    date: '2022',
    detail: 'Achieved 93.80% overall in Maharashtra State Board Secondary examinations.',
  },
];

export const ISLANDS = [
  {
    id: 'about',
    number: 1,
    name: 'About Me',
    shortLabel: 'ABOUT ME',
    subtitle: 'Identity, Education & Cybersecurity Internship',
    color: '#00f0ff',
    position: [0, 1.4, -27],
    radius: 7.2,
    tourCaption:
      'Island 1 — About Me: Meet Disha Chalwadi — B.E. IT student, Computer Technology diploma graduate (87.80%), and former Ignitech Cybersecurity Intern.',
  },
  {
    id: 'ai',
    number: 2,
    name: 'AI Universe',
    shortLabel: 'AI UNIVERSE',
    subtitle: 'scikit-learn, LightGBM, SHAP & Gemini',
    color: '#a855f7',
    position: [23.4, 2.8, -13.5],
    radius: 7.4,
    tourCaption:
      'Island 2 — AI Universe: Explore applied ML systems built with Python, FastAPI, scikit-learn, LightGBM, SHAP, and Gemini API.',
  },
  {
    id: 'devcity',
    number: 3,
    name: 'Developer City',
    shortLabel: 'DEV CITY',
    subtitle: 'Languages, Web, Databases & Security',
    color: '#3b82f6',
    position: [23.4, 2.0, 13.5],
    radius: 7.6,
    tourCaption:
      'Island 3 — Developer City: Tour districts covering C, C++, Java, Python, JS/TS, SQL, React, FastAPI, Node.js, and Network Security.',
  },
  {
    id: 'projects',
    number: 4,
    name: 'Project Galaxy',
    shortLabel: 'PROJECTS',
    subtitle: 'InternShield, StudyCanvas, Anuman & Car Rental',
    color: '#06b6d4',
    position: [0, 3.2, 27],
    radius: 7.8,
    tourCaption:
      'Island 4 — Project Galaxy: Click any portal to inspect InternShield AI, StudyCanvas AI, Anuman AI, and the Car Rental System.',
  },
  {
    id: 'achievements',
    number: 5,
    name: 'Experience & Milestones',
    shortLabel: 'MILESTONES',
    subtitle: 'Ignitech Internship, CTF Club & Academics',
    color: '#fbbf24',
    position: [-23.4, 2.4, 13.5],
    radius: 7.2,
    tourCaption:
      'Island 5 — Experience & Milestones: View Ignitech Cybersecurity Internship highlights, APSIT Cybersecurity Club events, and academic scores.',
  },
  {
    id: 'contact',
    number: 6,
    name: 'Contact Portal',
    shortLabel: 'CONTACT',
    subtitle: 'Email, Phone, Location & Resume',
    color: '#ec4899',
    position: [-23.4, 1.4, -13.5],
    radius: 7.2,
    tourCaption:
      'Island 6 — Contact Portal: Connect with Disha in Thane, Maharashtra via email, phone, or download the resume.',
  },
];

export const ASSISTANT_PRESETS = [
  {
    id: 'explore',
    question: 'How do I explore this universe?',
    answer:
      'Use WASD or Arrow keys (or the mobile D-pad) to walk across the glowing bridges, drag with your mouse to orbit, or click any island/dock button to warp there. You can also switch to Recruiter Mode anytime in the top bar.',
  },
  {
    id: 'ai-skills',
    question: 'What AI & ML projects has Disha built?',
    answer:
      'Disha built InternShield AI (4 ML classifiers on 10,000 samples with TF-IDF), StudyCanvas AI (HTML5 Canvas notebook + Gemini grounded citations), and Anuman AI (LightGBM traffic forecasting across 6 Indian cities with MAE 2.34 and SHAP).',
    targetIsland: 'ai',
  },
  {
    id: 'projects',
    question: 'Show me all 4 featured projects',
    answer: `Project Galaxy hosts 4 portals: ${PROJECTS_DATA.map((p) => p.title).join(' • ')}. Click any portal on Island 4 to inspect full technical details.`,
    targetIsland: 'projects',
  },
  {
    id: 'experience',
    question: 'Tell me about her internship & club work',
    answer:
      'Disha worked as a Cybersecurity Intern at Ignitech, Thane (Jun–Jul 2024) focusing on network security and vulnerability analysis, and is an active member of the APSIT Cybersecurity Club helping run CTF and Blackbox events.',
    targetIsland: 'achievements',
  },
  {
    id: 'tech-stack',
    question: 'What is her programming & web stack?',
    answer: DEVELOPER_CITY_DATA.districts
      .map((d) => `${d.name}: ${d.skills.join(', ')}`)
      .join(' | '),
    targetIsland: 'devcity',
  },
  {
    id: 'contact',
    question: 'How can I contact Disha?',
    answer: `Email ${PROFILE.contact.email} or call ${PROFILE.contact.phone} (Thane, Maharashtra). You can also download her resume directly from the top bar or Contact Portal.`,
    targetIsland: 'contact',
  },
];
