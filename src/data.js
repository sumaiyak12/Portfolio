export const person = {
  name: "Sumaiya Khan",
  first: "SUMAIYA",
  last: "KHAN",
  tagline: "Full-stack developer who builds things that matter.",
  year: "3rd Year · B.Tech CSE",
  college: "SRMCEM, Lucknow",
  email: "sumaiyaakhann07@gmail.com",
  linkedin: "https://www.linkedin.com/in/sumaiya-khan07",
  github: "https://github.com/sumaiyak12",
  instagram: "https://www.instagram.com/_._sumaiya_._5/",
  resume: "", // TODO: "/resume.pdf" after adding it to /public
  bio: [
    "A passionate Computer Science student with a keen interest in Artificial Intelligence, Machine Learning, and innovative technology. I enjoy building impactful projects, exploring creative ideas, and participating in hackathons to turn real-world problems into meaningful solutions.",
    "Beyond code, I'm a Mehndi artist who loves expressing creativity through art. Always curious, continuously learning, and driven to create something meaningful.",
  ],
};

export const stats = [
  { value: "Top 8", label: "of 2,000+ teams · Lenovo LEAP 2026" },
  { value: "5th", label: "of 500+ teams · RocketRide Buildathon" },
  { value: "Best UI/UX", label: "Winner · CodeBlitz 2.0" },
];

export const behindTheScenes = [
  { title: "Mehndi Artist", text: "Intricate patterns, steady hands, and a love for craft." },
  { title: "Community Builder", text: "Social Media Co-Lead at Nexus Community; Hackbuddy Mentor at Hackfest Lucknow." },
  { title: "Debater", text: "MUN at INSPIRUS and the University of Lucknow debate competition." },
];

export const skills = [
  { group: "Frontend", items: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "JavaScript"] },
  { group: "Backend", items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Python"] },
  { group: "AI / ML", items: ["Generative AI", "Ollama (Llama 3.2)", "NLP", "Edge AI", "AI Agents"] },
  { group: "Creative", items: ["UI/UX Design", "Mehndi Art", "Public Speaking", "Pitching"] },
];

// shot = file name in src/assets/images/projects (no extension)
// live = deployed site; used for the browser bar and as an automatic screenshot
export const projects = [
  {
    id: "01",
    title: "Verifolio",
    tag: "Proof of Skill & Portfolio Platform",
    desc: "An AI-powered portfolio, skill-gap analysis and verification platform for tech professionals. Turns your skills, projects and certificates into a verified portfolio, with a recruiter dashboard and AI interview questions.",
    stack: ["Full-stack", "AI", "Skill-gap analysis", "Verification"],
    shot: "verifolio",
    live: "https://verifolio-95wt.vercel.app",
    links: [
      { label: "Live site", href: "https://verifolio-95wt.vercel.app" },
      { label: "GitHub", href: "https://github.com/sumaiyak12/Verifolio" },
    ],
  },
  {
    id: "02",
    title: "SentinelPulse",
    tag: "Lenovo LEAP · Top 8 of 2,000+ teams",
    desc: "A predictive, privacy-first personal safety platform. On-device edge AI learns your behavioural baseline, then opens a confirmation window before silently alerting trusted contacts.",
    stack: ["Edge AI", "On-device ML", "Privacy-first", "React"],
    shot: "sentinelpulse",
    live: "https://sentinelpulse-phi.vercel.app/",
    links: [
      { label: "Live site", href: "https://sentinelpulse-phi.vercel.app/" },
      { label: "GitHub", href: "" }, // TODO
    ],
  },
   {
    id: "03",
    title: "NAQSH",
    tag: "Har Dhaage Ki Kahani",
    desc: "AI-verified provenance for India's handmade crafts, starting with Lucknow's Chikankari. An AI reverse-side embroidery check, a tamper-evident seal and a provenance ledger tell the story of every thread.",
    stack: ["AI Verification", "Blockchain", "QR", "React"],
    shot: "naqsh",
    live: "https://naqsh-cyan.vercel.app/",
    links: [
      { label: "Live site", href: "https://naqsh-cyan.vercel.app/" },
      { label: "LinkedIn post", href: "https://lnkd.in/dha2tgkq" },
    ],
  },
  {
    id: "04",
    title: "StudyTube AI",
    tag: "Internship project",
    desc: "Paste a YouTube link and get AI-powered summaries, detailed notes, key takeaways, MCQs and flashcards, all generated locally with Llama 3.2.",
    stack: ["React", "Tailwind", "Node.js", "Express", "Ollama"],
    shot: "studytube",
    live: "",
    links: [{ label: "GitHub", href: "https://lnkd.in/gzx2vFy9" }],
  },
];

// key = file name in src/assets/images/moments (no extension)
export const moments = [
  { key: "codeblitz-2-best-ui-ux", title: "Best UI/UX · CodeBlitz 2.0", caption: "Winner · Oct 2026", cat: "Wins" },
  { key: "lenovo-leap-2026", title: "Lenovo LEAP Hackathon 2026", caption: "Top 8 of 2,000+ teams", cat: "Wins" },
  { key: "evolothon-1", title: "Evolothon 1.0", caption: "Participant · Jul 2026", cat: "Certificates" },
  { key: "codeblitz-2026", title: "CodeBlitz 2026", caption: "Participant · Apr 2026", cat: "Certificates" },
  { key: "debate-lucknow", title: "Debate · University of Lucknow", caption: "Participant · Apr 2026", cat: "Certificates" },
  { key: "srdt-fullstack", title: "Full Stack with Python · SRDT", caption: "Internship training · Aug 2025", cat: "Certificates" },
  { key: "mun-inspirus", title: "MUN · INSPIRUS", caption: "BBDNIIT", cat: "Certificates" },
];

export const reel = [
  {
    date: "Oct 2026",
    title: "Best UI/UX Winner",
    org: "CodeBlitz 2.0 · OSEN × Craftora",
    text: "Won Best UI/UX at Lucknow Public PG College.",
    highlight: true,
    certs: ["codeblitz-2-best-ui-ux"],
  },
  {
    date: "Sep 2026",
    title: "Top 8 of 2,000+ Teams",
    org: "Lenovo LEAP Hackathon 2026 · Team SheCodes",
    text: "Built SentinelPulse and pitched at AKTU Lucknow: 2,000+ teams → Top 50 → Top 10 → Top 8.",
    highlight: true,
    certs: ["lenovo-leap-2026"],
  },
  {
    date: "2026",
    title: "5th of 500+ Teams · $100 Prize",
    org: "RocketRide Buildathon · Team Tech Divas",
    text: "Built Squawk, an AI system that finds, verifies and procures the right replacement aircraft part, with a Validator agent as the safety layer.",
    highlight: true,
  },
  {
    date: "Oct 21, 2026",
    title: "Hackbuddy Mentor",
    org: "Hackfest Lucknow · GDG on Campus",
    text: "Guided fellow builders in turning ideas into working projects.",
  },
  {
    date: "Jul 2026",
    title: "Evolothon 1.0 Participant",
    org: "Evolotek · Team Tech-Lababdar",
    text: "Innovation hackathon at the Atal Bihari Vajpayee Scientific Convention Centre, Lucknow.",
    certs: ["evolothon-1"],
  },
  {
    date: "Apr 2026",
    title: "CodeBlitz 2026 · Debate Competition",
    org: "OSEN · University of Lucknow",
    text: "Participated in CodeBlitz 2026 and the Sanskritiki Debating Club competition.",
    certs: ["codeblitz-2026", "debate-lucknow"],
  },
  {
    date: "Aug 2025",
    title: "Full Stack with Python",
    org: "SRDT Summer Internship Training · SRMCEM",
    text: "Two-week training on development fundamentals and full-stack development.",
    certs: ["srdt-fullstack"],
  },
  {
    date: "Earlier",
    title: "MUN Participant",
    org: "INSPIRUS · BBDNIIT",
    text: "Model United Nations participation certificate.",
    certs: ["mun-inspirus"],
  },
];