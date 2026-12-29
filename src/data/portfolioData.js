export const PERSONAL_INFO = {
  name: 'Sibsankar Maity',
  signatureName: 'Siba',
  role: 'Developer & Designer',
  status: 'Available for freelance',
  heroHeadingLine1: "Hi, I'm",
  heroHeadingLine2: 'Sibsankar Maity',
  heroSubtitle: 'A Passionate Developer & Designer who loves to build cool stuff.',
  aboutIntro:
    "I'm Sibsankar Maity, a B.Tech student and a passionate developer. I love exploring new technologies and creating user-friendly web experiences.",
  aboutExtended: {
    education: 'B.Tech in Computer Science & Engineering · Adamas University',
    educationTimeline: [
      {
        id: 'adamas',
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'Adamas University · Kolkata, West Bengal',
        period: '2025 – 2029',
        detail: 'Full-Stack Web Development, AI Systems & Software Engineering',
      },
      {
        id: 'haripur',
        degree: 'Higher Secondary (10+2) · Science',
        institution: 'Haripur High School · Purba Medinipur, WB',
        period: 'Completed',
        detail: 'Mathematics, Physics, Chemistry & Computer Fundamentals',
      },
    ],
    focus: 'Full-Stack Web Development, Real-Time AI & Interactive UI',
    philosophy:
      'I believe great software sits at the intersection of Swiss-grid clarity, thoughtful engineering, and tactile delight. Every pixel and every line of code should earn its place.',
    highlights: [
      'Building real-time AI voice companions & synchronized web apps',
      'Designing editorial & neo-brutalist component systems',
      'Active member of TitanX Robotics · Edge AI & Web Engineering',
    ],
  },
  githubUsername: 'oii-siba',
  email: 'maitysibsankar56@gmail.com',
  phone: '+91 8207004928',
  location: 'Purba Medinipur, West Bengal, India',
  timezone: 'Asia/Kolkata',
  resumeUrl: '/resume/Sibsankar-Maity-Resume.pdf',
  socials: {
    github: 'https://github.com/oii-siba',
    linkedin:
      'https://www.linkedin.com/in/sib-sankar-maity-7343a937a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    twitter: 'https://x.com/Siba0798',
    instagram: 'https://www.instagram.com/oii_siba_07?igsh=eDRud2ZjOW5kY3Bx',
    facebook: 'https://www.facebook.com/share/17ihZEfHPS/',
    youtube: 'https://youtube.com/@sibsankarmaity',
  },
};

export const ABOUT_STATS = [
  { id: 'projects', value: '5+', label: 'Projects Completed', icon: 'code' },
  { id: 'clients', value: '2+', label: 'Live Deployments', icon: 'users' },
  { id: 'learning', value: '100%', label: 'Learning Mode', icon: 'trophy' },
];

export const EXPERIENCE_DATA = [
  {
    id: 'exp-titanx',
    organization: 'TitanX Robotics',
    logoText: 'TX',
    logoBg: '#064BFF',
    role: 'Active Member · Robotics & Web Engineering',
    duration: 'Active',
    startDate: '2026',
    endDate: 'Present',
    summary:
      'Active member of TitanX Robotics, collaborating on autonomous rovers, drones, edge AI computing, and the team’s interactive web platform.',
    details: [
      'Contributed to the TitanX Robotics web portal, Robotics Builder showcase, and student engineering initiatives.',
      'Exploring edge AI, autonomous navigation, and real-time telemetry interfaces.',
    ],
    tags: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
  },
  {
    id: 'exp-1',
    organization: 'Studio / Tech Org (Placeholder)',
    logoText: 'ST',
    logoBg: '#FF873D',
    role: 'Frontend Developer Intern',
    duration: '2m',
    startDate: '01.2026',
    endDate: '02.2026',
    summary:
      'Developed responsive and high-performance user interfaces using modern component architecture and design tokens.',
    details: [
      'Built reusable React UI components with accessible keyboard navigation and crisp responsive grids.',
      'Collaborated on design-system spacing, typography, and state management optimizations.',
    ],
    tags: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 'exp-2',
    organization: 'University Tech Club (Placeholder)',
    logoText: 'UT',
    logoBg: '#064BFF',
    role: 'Web Platform Organizer',
    duration: '6m',
    startDate: '08.2025',
    endDate: '01.2026',
    summary:
      'Maintained and improved student portal dashboards and event microsites for campus developer communities.',
    details: [
      'Streamlined dashboard navigation and reduced page load bottlenecks across mobile devices.',
      'Mentored junior contributors on Git workflows, semantic HTML, and clean CSS architecture.',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Git'],
  },
  {
    id: 'exp-3',
    organization: 'Open Source & Freelance (Placeholder)',
    logoText: 'OS',
    logoBg: '#FFD43B',
    role: 'UI/UX & Frontend Contributor',
    duration: 'Ongoing',
    startDate: '2024',
    endDate: 'Present',
    summary:
      'Designing and shipping minimal editorial templates, developer utilities, and interactive web experiments.',
    details: [
      'Crafted custom Figma prototypes and translated them directly into production-ready React + Vite apps.',
      'Focused on zero-bloat performance, clean typography, and accessible interactive patterns.',
    ],
    tags: ['React', 'Figma', 'CSS', 'Vite'],
  },
];

export const PROJECTS = [
  {
    id: 'compressor',
    title: 'Compressor',
    date: 'Dec 2026',
    featured: true,
    description: 'All-in-one tool to compress images, PDFs & videos, convert files, and create ZIPs.',
    longDescription:
      'Compressor is an all-in-one file tool to compress images, PDFs, and videos, convert formats, create ZIP archives, and download processed files — installable directly as a fast PWA on mobile and desktop.',
    category: 'Web App · PWA',
    dotColor: '#FF873D',
    logo: 'compressor-svg',
    image: '/images/project-compressor.jpg',
    tags: ['React', 'Next.js', 'PWA', 'File Tools'],
    liveUrl: 'https://compressor-app-theta.vercel.app/',
    githubUrl: 'https://github.com/oii-siba/Compressor',
  },
  {
    id: 'zoya-ai',
    title: 'Zoya AI Assistance',
    date: 'Dec 2026',
    featured: true,
    logo: '/images/logo-zoya.png',
    description: 'Real-time multimodal voice AI & Windows OS companion powered by Gemini Live API.',
    longDescription:
      'Zoya AI Assistance is an ultra-low-latency, full-duplex multimodal voice AI companion built on Google Gemini Multimodal Live WebSocket API. Speaks Bengali, English & Hindi, detects vocal emotion, sends background WhatsApp messages via Baileys, automates Windows apps & alarms, and features 6 handcrafted voice personas.',
    category: 'AI · Voice Companion',
    dotColor: '#A855F7',
    image: '/images/project-zoya.jpg',
    tags: ['Gemini Live API', 'React', 'TypeScript', 'WebSockets', 'WhatsApp Baileys', 'Windows OS'],
    liveUrl: 'https://zoya-ai-assitance.vercel.app/',
    githubUrl: 'https://github.com/oii-siba/zoya-Ai-Assitance',
  },
  {
    id: 'titanx-robotics',
    title: 'TitanX Robotics',
    date: 'Dec 2026',
    featured: true,
    logo: '/images/logo-titanx.png',
    description:
      'Next-generation robotics projects, autonomous drones, AI systems, and student engineering innovations.',
    longDescription:
      'TitanX Robotics — Engineering the future through intelligent machines, autonomous rovers, drones, edge AI computing, and student robotics innovation. Features an interactive Robotics Builder, project showcase, active member directory, and event portal.',
    category: 'Robotics · Web App',
    dotColor: '#064BFF',
    image: '/images/project-titanx.jpg',
    tags: ['React', 'Robotics Builder', 'Edge AI', 'Autonomous Systems'],
    liveUrl: 'https://titan-x-robotics.vercel.app/',
    githubUrl: 'https://github.com/Titanxrobotics/TitanX-Robotics',
  },
  {
    id: 'tunetogether',
    title: 'TuneTogether',
    date: 'Dec 2026',
    featured: true,
    logo: '/images/logo-listentogether.png',
    description:
      'Listen together in perfect sync across any device with QR room join, live chat & YouTube playback.',
    longDescription:
      'TuneTogether (Listen Together) lets a host create a room, share a link or QR code, and stream synchronized YouTube music across multiple phones in real time using Firebase Realtime Database server-time offset, Google Auth, automatic drift correction, live chat, and reactions.',
    category: 'Web App · Real-Time',
    dotColor: '#22C55E',
    image: '/images/project-tunetogether.jpg',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'YouTube API', 'Real-Time Sync'],
    liveUrl: 'https://listen-together.maitysibsankar56.workers.dev/',
    githubUrl: 'https://github.com/oii-siba/Listen-Together',
  },
  {
    id: 'codevision',
    title: 'CodeVision',
    date: 'In Progress',
    featured: true,
    status: 'In Progress',
    logo: '/images/logo-codevision.png',
    description:
      'Interactive 2D/3D code execution visualizer with multilingual AI & local Charvi TTS.',
    longDescription:
      'See the Code. Understand It. CodeVision parses C, C++, Python, Java & JavaScript, traces execution step by step with live 2D/3D stack & heap animations (Three.js), explains every line in English, বাংলা, and हिंदी via Gemini API, narrates locally in-browser using Mithi Tiny (Charvi), and exports 1080p WebM tutorial videos. Currently in active development.',
    category: 'AI · EdTech · 3D',
    dotColor: '#8B5CF6',
    image: '/images/project-codevision.jpg',
    tags: ['React', 'Three.js', 'Monaco Editor', 'Gemini AI', 'Mithi Tiny TTS'],
    liveUrl: '',
    githubUrl: 'https://github.com/oii-siba/CodeVision',
  },
  {
    id: 'ai-health',
    title: 'AI-Health',
    date: 'Dec 2026',
    featured: true,
    logo: '/images/logo-aihealth.png',
    description:
      'Your smart health companion with AI symptom checker, skin detector & live assistant.',
    longDescription:
      'AI-Health Symptoms Checker is an all-in-one smart health companion featuring an interactive Front/Back Anatomical Body Map Symptom Checker, Skin Detector, Heart Rate Monitor, Sleep & BMI Tracker, Blood Report Analyzer, Risk Predictor, Health Reminders, Scan History, and a Live multilingual AI Chat Assistant.',
    category: 'AI · HealthTech',
    dotColor: '#22C55E',
    image: '/images/project-aihealth.jpg',
    tags: ['React', 'AI Assistant', 'HealthTech', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://ai-health-symptomps-checker.vercel.app/',
    githubUrl: 'https://github.com/oii-siba/Ai-Health-Symptomps-Checker',
  },
  {
    id: 'robotics-builder',
    title: 'Robotics Builder',
    date: 'Dec 2026',
    featured: true,
    logo: '/images/logo-robotics-builder.png',
    description:
      '3D visual robotics studio to design circuits, write firmware, and run live simulations.',
    longDescription:
      'Robotics Builder is an all-in-one Next.js studio to design, code, and visualize robots in one place. Features an interactive circuit & wiring canvas (ESP32, Arduino Uno/Mega, PCA9685, PIR, motors & sensors), 3D Assembly view, Firmware Code editor, DOM & Specs, and a real-time Simulation Arena.',
    category: 'Robotics · 3D · Next.js',
    dotColor: '#064BFF',
    image: '/images/project-robotics-builder.jpg',
    tags: ['Next.js', 'React', '3D Assembly', 'Robotics', 'Simulation'],
    liveUrl: 'https://robotics-builder-studio.vercel.app/',
    githubUrl: 'https://github.com/oii-siba/Robotics-Builder',
  },
  {
    id: 'trustify',
    title: 'Trustify',
    date: 'Dec 2026',
    featured: true,
    logo: '/images/trustify-logo.jpg',
    description:
      'AI-powered web threat detection & digital trust intelligence dashboard (HackMatrix 2026).',
    longDescription:
      'Trustify combines 4 security inspection engines—ML Threat Analysis (typosquatting, entropy & DOM heuristics), TLS/Certificate Transparency Forensics (eMudhra weak-key heuristics & crt.sh), Passive WebSec Header Audit, and Collaborative Threat Intel with SSRF Guard & MCP Server—into an explainable 0–100 Digital Trust Score.',
    category: 'Cybersecurity · AI · Next.js',
    dotColor: '#468D8B',
    image: '/images/project-trustify.jpg',
    tags: ['Next.js 14', 'Tailwind CSS', 'ML Heuristics', 'TLS/CT', 'MCP Server'],
    liveUrl: 'https://trustify-hackmatrix.vercel.app/',
    githubUrl: 'https://github.com/arghachowdhury2006-gif/Trustify_Hackmatrix',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    title: 'Frontend Developer (React) — Placeholder',
    issuer: 'HackerRank',
    date: '2026',
    badgeColor: '#22C55E',
    badgeCode: 'HR',
    credentialId: 'DEMO-REACT-001',
    verifyUrl: 'https://www.hackerrank.com/',
    previewSummary: 'Verified skills in React components, hooks, state management, and responsive UI architecture.',
  },
  {
    id: 'cert-2',
    title: 'Full Stack Web Development — Placeholder',
    issuer: 'Udemy',
    date: '2025',
    badgeColor: '#A855F7',
    badgeCode: 'UD',
    credentialId: 'DEMO-FS-002',
    verifyUrl: 'https://www.udemy.com/',
    previewSummary: 'Comprehensive coursework covering HTML, CSS, JavaScript, Node.js, Express, and REST APIs.',
  },
  {
    id: 'cert-3',
    title: 'Cloud Foundations & Architecture — Placeholder',
    issuer: 'Amazon Web Services',
    date: '2025',
    badgeColor: '#FF873D',
    badgeCode: 'AWS',
    credentialId: 'DEMO-AWS-003',
    verifyUrl: 'https://aws.amazon.com/certification/',
    previewSummary: 'Core cloud computing concepts, deployment pipelines, and scalable infrastructure fundamentals.',
  },
  {
    id: 'cert-4',
    title: 'AI & Agentic Workflows Foundations — Placeholder',
    issuer: 'Oracle / Hugging Face',
    date: '2026',
    badgeColor: '#F43F46',
    badgeCode: 'AI',
    credentialId: 'DEMO-AI-004',
    verifyUrl: 'https://huggingface.co/',
    previewSummary: 'Foundations of modern AI tooling, prompt engineering, and structured agent workflows.',
  },
];

export const TECH_STACK_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: '#064BFF',
    items: [
      { name: 'React', icon: 'react', bg: '#7DD3FC' },
      { name: 'Next.js', icon: 'nextjs', bg: '#FFFFFF' },
      { name: 'JavaScript', icon: 'javascript', bg: '#FFD43B' },
      { name: 'TypeScript', icon: 'typescript', bg: '#93C5FD' },
      { name: 'HTML', icon: 'html', bg: '#FDBA74' },
      { name: 'CSS', icon: 'css', bg: '#BFDBFE' },
      { name: 'Tailwind CSS', icon: 'tailwind', bg: '#67E8F9' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: '#FF873D',
    items: [
      { name: 'Node.js', icon: 'nodejs', bg: '#86EFAC' },
      { name: 'Express', icon: 'express', bg: '#E5E7EB' },
      { name: 'Python', icon: 'python', bg: '#FDE047' },
      { name: 'APIs', icon: 'apis', bg: '#FED7AA' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: '#F43F46',
    items: [
      { name: 'Git', icon: 'git', bg: '#FCA5A5' },
      { name: 'GitHub', icon: 'github', bg: '#E5E7EB' },
      { name: 'Figma', icon: 'figma', bg: '#C4B5FD' },
      { name: 'VS Code', icon: 'vscode', bg: '#93C5FD' },
      { name: 'Docker', icon: 'docker', bg: '#BAE6FD' },
    ],
  },
];

export const ANALYTICS_CONFIG = {
  isConfigured: false,
  provider: 'Cookie-Free Analytics',
  endpoint: '',
  siteId: '',
};

export const SPOTIFY_CONFIG = {
  // Set this to your serverless endpoint (e.g. "/api/spotify" on Vercel/Netlify)
  // that returns: { isPlaying, title, artists, cover, durationMs, progressMs, songUrl }
  apiEndpoint: '',
  pollIntervalMs: 15000,
};

export const MUSIC_TRACK = {
  title: 'Midnight Lo-Fi Sketch',
  artist: 'Placeholder Radio',
  audioSrc: '',
  durationSeconds: 168,
};
