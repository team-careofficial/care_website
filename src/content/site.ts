/* ============================================================
   QUBE Ventures Limited — central content configuration.
   Every page reads from this file. Only publish verified facts.
   ============================================================ */

export const SITE = {
  name: "QUBE Ventures Limited",
  short: "QUBE",
  tagline: "Engineering the Future.",
  statement: "Built in Bangladesh. Designed for the World.",
  description:
    "QUBE Ventures Limited is a Bangladesh-based technology and innovation venture building assistive technology, robotics, electronics and education for Bangladesh and the world.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://qube-ventures.vercel.app",
  location: "Bangladesh",
  /* Add verified details when available. Empty values are hidden on the site. */
  email: "",
  socials: [] as { name: string; url: string }[],
};

/* Media slots. Put files in /public/media and set the path here. Empty = clearly marked placeholder. */
export const MEDIA = {
  heroVideo: "",
  careImage: "",
  careVideo: "",
  bangladeshImage: "",
};

export const NAV = [
  { label: "About", href: "/about" },
  { label: "Ventures", href: "/ventures" },
  { label: "Innovations", href: "/innovations" },
  { label: "Research", href: "/research" },
  { label: "Impact", href: "/impact" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const MENU_EXTRA = [
  { label: "C.A.R.E.", href: "/care" },
  { label: "Founders", href: "/founders" },
  { label: "Recognition", href: "/recognition" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "Partnerships", href: "/partnerships" },
];

/* ---------------- Ventures ---------------- */
export type Status = "Active" | "In development" | "Planned";

export type Venture = {
  slug: string;
  name: string;
  logo: string;
  domain: string;
  summary: string;
  status: Status;
  axis: "X" | "Y" | "Z";
  focus: string[];
  body: string[];
};

/* Status values: only C.A.R.E. is confirmed active. Update as ventures launch. */
export const VENTURES: Venture[] = [
  {
    slug: "care",
    name: "C.A.R.E.",
    logo: "/brand/ventures/care.png",
    domain: "Assistive Technology",
    summary: "Assistive technology, intelligent mobility and accessibility.",
    status: "Active",
    axis: "X",
    focus: ["Smart wheelchair", "Gesture & head control", "Guardian monitoring", "Accessibility interfaces"],
    body: [
      "C.A.R.E. (Controlled Assistive Responsive Equipment) is QUBE's flagship initiative and its most mature work. It began with the C.A.R.E. smart wheelchair, built by the founders' project team to give people with limited mobility more independence.",
      "The wheelchair has gone through three generations, from hand-gesture control to head-gesture control, and is now being extended with AI-based safety and a caregiver monitoring system.",
    ],
  },
  {
    slug: "care-academy",
    name: "Care Academy",
    logo: "/brand/ventures/care-academy.png",
    domain: "Education",
    summary: "Robotics, STEM education, engineering and technology mentorship.",
    status: "Planned",
    axis: "Y",
    focus: ["Robotics courses", "STEM mentorship", "Workshops", "Competition coaching"],
    body: [
      "Care Academy is planned as QUBE's education arm: hands-on robotics, engineering and technology mentorship for students across Bangladesh.",
      "It grows out of the founders' own teaching, including the Robotics Mastery with Team C.A.R.E. 2026 programme.",
    ],
  },
  {
    slug: "qube-digital",
    name: "Qube Digital",
    logo: "/brand/ventures/qube-digital.png",
    domain: "Software & AI",
    summary: "Software engineering, artificial intelligence and digital solutions.",
    status: "Planned",
    axis: "Y",
    focus: ["Web & mobile platforms", "Applied AI", "Dashboards & IoT software"],
    body: [
      "Qube Digital is planned to bring together QUBE's software work: applications, AI and the platforms that connect QUBE hardware to the people who use it.",
    ],
  },
  {
    slug: "qube-gadgets",
    name: "Qube Gadgets",
    logo: "/brand/ventures/qube-gadgets.png",
    domain: "Consumer Technology",
    summary: "Innovative consumer technology and smart devices.",
    status: "Planned",
    axis: "Z",
    focus: ["Smart devices", "Connected home", "Everyday tools"],
    body: ["Qube Gadgets is planned to design smart consumer devices made for everyday life in Bangladesh and beyond."],
  },
  {
    slug: "qube-labs",
    name: "Qube Labs",
    logo: "/brand/ventures/qube-labs.png",
    domain: "Research & Prototyping",
    summary: "Research, R&D and rapid prototyping.",
    status: "Planned",
    axis: "Z",
    focus: ["Applied research", "Prototyping", "Testing"],
    body: ["Qube Labs is planned as the shared research and prototyping space behind every QUBE venture."],
  },
  {
    slug: "qube-robotics",
    name: "Qube Robotics",
    logo: "/brand/ventures/qube-robotics.png",
    domain: "Robotics",
    summary: "Robotics, intelligent machines and automation.",
    status: "Planned",
    axis: "X",
    focus: ["Intelligent machines", "Automation", "Competition robotics"],
    body: ["Qube Robotics is planned to build intelligent machines and automation systems, drawing on the founders' competition robotics experience."],
  },
  {
    slug: "qube-electronics",
    name: "Qube Electronics",
    logo: "/brand/ventures/qube-electronics.png",
    domain: "Hardware",
    summary: "Embedded systems, electronic products and hardware development.",
    status: "Planned",
    axis: "X",
    focus: ["Embedded systems", "PCB design", "Hardware products"],
    body: ["Qube Electronics is planned to design embedded systems, circuit boards and electronic products in Bangladesh."],
  },
  {
    slug: "qube-industries",
    name: "Qube Industries",
    logo: "/brand/ventures/qube-industries.png",
    domain: "Manufacturing",
    summary: "Engineering, product manufacturing and industrial innovation.",
    status: "Planned",
    axis: "X",
    focus: ["Product manufacturing", "Engineering services", "Industrial innovation"],
    body: ["Qube Industries is planned to take QUBE products from prototype to local manufacturing."],
  },
  {
    slug: "qube-energy",
    name: "Qube Energy",
    logo: "/brand/ventures/qube-energy.png",
    domain: "Energy",
    summary: "Sustainable energy technologies and intelligent energy systems.",
    status: "Planned",
    axis: "Z",
    focus: ["Clean energy", "Smart power management", "Energy systems"],
    body: ["Qube Energy is planned to work on sustainable and intelligent energy systems."],
  },
  {
    slug: "care-foundation",
    name: "Care Foundation",
    logo: "/brand/ventures/care-foundation.png",
    domain: "Social Impact",
    summary: "Technology accessibility, community development and social impact.",
    status: "Planned",
    axis: "Y",
    focus: ["Accessibility", "Community programmes", "Rural innovation"],
    body: ["Care Foundation is planned as QUBE's social impact arm, bringing technology and technology education to people and communities who are often left out."],
  },
];

/* ---------------- C.A.R.E. ---------------- */
export const CARE_FEATURES = {
  demonstrated: [
    { title: "Head-gesture controlled mobility", text: "Drive the wheelchair with head movement. Demonstrated on the V2 prototype." },
    { title: "Hand & finger gesture control", text: "Gesture-based driving, the control method of the first prototype." },
    { title: "Wireless control link", text: "A wireless link between the gesture controller and the drive system." },
  ],
  development: [
    { title: "Intelligent safety systems", text: "AI obstacle detection and safer navigation." },
    { title: "Guardian monitoring", text: "A caregiver dashboard for live status, location and alerts." },
    { title: "Accessible control interfaces", text: "Voice and eye-gaze interfaces for users who cannot use gestures." },
    { title: "Health monitoring", text: "Research into ECG-based monitoring and emergency alerts." },
  ],
};

export const CARE_GENERATIONS = [
  { tag: "V1", year: "2025", name: "Foundation", status: "Demonstrated", points: ["Hand-gesture control", "Basic IoT", "Mobility assistance"] },
  { tag: "V2", year: "2025", name: "Advanced Control", status: "Demonstrated", points: ["Head-gesture control", "Redesigned chassis", "Improved safety"] },
  { tag: "V3", year: "2026", name: "Intelligent Mobility", status: "In development", points: ["Obstacle detection", "Voice interaction", "Guardian dashboard"] },
];

/* ---------------- Research ---------------- */
export const RESEARCH = [
  { title: "Assistive Technology", text: "Mobility and independence for people with disabilities." },
  { title: "Artificial Intelligence", text: "Perception, safety and intelligent assistance." },
  { title: "Robotics & Automation", text: "Machines that sense, decide and act." },
  { title: "Embedded Systems", text: "Firmware and electronics at the heart of every product." },
  { title: "Biomedical Engineering", text: "Health signals such as ECG, read safely and reliably." },
  { title: "Human-Machine Interaction", text: "Control by gesture, head movement, voice and gaze." },
  { title: "Sustainable Technology", text: "Efficient power and longer-lasting hardware." },
  { title: "Smart Manufacturing", text: "From prototype to products made in Bangladesh." },
];

export const PROCESS = [
  { step: "Observe", text: "Start from a real person and a real problem." },
  { step: "Prototype", text: "Build fast, on the bench, with what is available." },
  { step: "Test", text: "Test with users, at competitions and in the real world." },
  { step: "Refine", text: "Each generation answers what the last could not do." },
];

/* ---------------- Recognition ----------------
   These are achievements of the founders' project team (Team C.A.R.E.),
   not corporate awards of QUBE Ventures Limited. */
export type Award = { title: string; result: string; place: string; year: string; scope: "International" | "National"; tier: "gold" | "silver" | "bronze" | "honour" };
export const AWARDS: Award[] = [
  { title: "World Robot Games", result: "International Bronze Medal", place: "Japan", year: "2026", scope: "International", tier: "bronze" },
  { title: "WICE — World Innovation Competition & Exhibition", result: "Silver Medal", place: "Malaysia", year: "2026", scope: "International", tier: "silver" },
  { title: "GRIC — Global Robotics & Innovation Consortium", result: "Special Mention", place: "Istanbul, Turkey", year: "2026", scope: "International", tier: "honour" },
  { title: "APICTA Awards 2025", result: "International Representation", place: "Kaohsiung, Taiwan", year: "2025", scope: "International", tier: "honour" },
  { title: "World Robot Games Bangladesh", result: "Gold Medal", place: "Bangladesh", year: "2026", scope: "National", tier: "gold" },
  { title: "World Robot Olympiad Bangladesh", result: "Gold Medal", place: "Bangladesh", year: "", scope: "National", tier: "gold" },
  { title: "Bangladesh ICT & Innovation Award 2025", result: "Champion", place: "Bangladesh", year: "2025", scope: "National", tier: "gold" },
  { title: "16th DRMC Science Carnival", result: "Champion", place: "Dhaka", year: "2025", scope: "National", tier: "gold" },
  { title: "TECHNOVATION-25 — Robo Display", result: "National Champion", place: "Bangladesh", year: "2025", scope: "National", tier: "gold" },
  { title: "National Science & Technology Fest", result: "Runner-Up, Senior Group (47th)", place: "Bangladesh", year: "2025–26", scope: "National", tier: "silver" },
];

/* ---------------- Founders ---------------- */
export const FOUNDERS = [
  {
    name: "Md. Shafayet Biswas",
    role: "Co-Founder",
    axis: "X",
    axisLabel: "Hardware",
    bio: "Founder of Team C.A.R.E., where he leads hardware for the C.A.R.E. smart wheelchair. He also founded the Robotics Association of Rajbari and Formula Adamjee.",
    initials: "SB",
  },
  {
    name: "Debojit Saha Jit",
    role: "Co-Founder",
    axis: "Y",
    axisLabel: "Software",
    bio: "Leads software for Team C.A.R.E., building the code and interfaces behind the C.A.R.E. smart wheelchair.",
    initials: "DJ",
  },
  {
    name: "Sabit Islam Efty",
    role: "Co-Founder",
    axis: "Z",
    axisLabel: "Connectivity",
    bio: "Leads IoT for Team C.A.R.E., connecting the wheelchair to sensors, dashboards and the people who care for its users.",
    initials: "SE",
  },
];

/* ---------------- Newsroom ---------------- */
export type Article = { slug: string; title: string; category: string; date: string; dateISO?: string; excerpt: string; body: string[] };
export const NEWS: Article[] = [
  {
    slug: "qube-ventures-official-website",
    title: "QUBE Ventures launches its official website",
    category: "Company announcement",
    date: "December 2026",
    dateISO: "2026-12-18",
    excerpt: "One home for QUBE's ventures, research and the C.A.R.E. smart wheelchair.",
    body: [
      "QUBE Ventures Limited has launched its official website, bringing together its ventures, research areas and the C.A.R.E. smart wheelchair in one place.",
      "QUBE was founded by Md. Shafayet Biswas, Debojit Saha Jit and Sabit Islam Efty. Its three founders, like the three axes of a cube, share one vision: technology built in Bangladesh for the world.",
    ],
  },
  {
    slug: "world-robot-games-bronze-japan",
    title: "International bronze at the World Robot Games in Japan",
    category: "Competition achievement",
    date: "2026",
    excerpt: "The founders' project team won an international bronze medal at the World Robot Games in Japan.",
    body: [
      "Team C.A.R.E., the project team led by QUBE's founders, won an International Bronze Medal at the World Robot Games in Japan.",
      "The team qualified for the international stage after winning gold at World Robot Games Bangladesh.",
    ],
  },
  {
    slug: "wice-malaysia-silver",
    title: "Silver medal at WICE in Malaysia",
    category: "Competition achievement",
    date: "2026",
    excerpt: "Silver among more than 1,000 participants at the World Innovation Competition and Exhibition.",
    body: [
      "Team C.A.R.E. won a silver medal at the World Innovation Competition and Exhibition (WICE) in Malaysia, competing among more than 1,000 participants from around the world.",
    ],
  },
  {
    slug: "apicta-2025-taiwan",
    title: "Representing Bangladesh at APICTA 2025 in Taiwan",
    category: "Competition achievement",
    date: "December 2025",
    dateISO: "2025-12-01",
    excerpt: "The C.A.R.E. smart wheelchair represented Bangladesh at the Asia Pacific ICT Alliance Awards in Kaohsiung.",
    body: [
      "The C.A.R.E. smart wheelchair represented Bangladesh at the APICTA Awards 2025 in Kaohsiung, Taiwan, one of the Asia-Pacific region's leading technology awards.",
    ],
  },
  {
    slug: "bangladesh-ict-innovation-award-2025",
    title: "Champion at the Bangladesh ICT & Innovation Award 2025",
    category: "Competition achievement",
    date: "October 2025",
    dateISO: "2025-10-18",
    excerpt: "Team C.A.R.E. was named champion among more than 250 projects nationwide.",
    body: ["Team C.A.R.E. was named champion at the Bangladesh ICT & Innovation Award 2025, chosen from more than 250 projects across the country."],
  },
  {
    slug: "robotics-mastery-2026",
    title: "Robotics Mastery with Team C.A.R.E. 2026",
    category: "Educational initiative",
    date: "2026",
    excerpt: "A seven-class robotics training programme for students, organised by Science Spark.",
    body: [
      "Robotics Mastery with Team C.A.R.E. 2026 is a seven-class robotics training programme for students, organised by Science Spark and taught by the C.A.R.E. team.",
      "Classes include the Arduino IDE, coding and AI prompting. The programme is an early step toward QUBE's planned education venture, Care Academy.",
    ],
  },
];

/* ---------------- Partnerships / contact ---------------- */
export const PATHWAYS = [
  { key: "investors", title: "Investors", text: "Back technology built in Bangladesh." },
  { key: "research", title: "Research collaborators", text: "Work with us on assistive technology, AI and robotics." },
  { key: "institutions", title: "Institutional partners", text: "Government, NGOs and healthcare organisations." },
  { key: "education", title: "Educational institutions", text: "Robotics and STEM programmes for your students." },
  { key: "manufacturing", title: "Manufacturing partners", text: "Help us take prototypes to production." },
  { key: "media", title: "Media inquiries", text: "Interviews, features and press." },
  { key: "general", title: "General inquiries", text: "Anything else." },
];

export const CAREER_AREAS = ["Embedded & hardware engineering", "Software & AI", "Mechanical design", "Robotics education", "Design & communication"];

export const IMPACT_COMMITMENTS = [
  "Accessible robotics education",
  "STEM mentorship",
  "Technology workshops",
  "Rural innovation",
  "Affordable engineering resources",
  "Empowering young innovators",
  "Technology for people with disabilities",
];
