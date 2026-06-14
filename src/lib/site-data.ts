export const SITE = {
  name: "Winners Edge Academy",
  shortName: "Winners Edge",
  tagline: "Master the Edge of Excellence.",
  description:
    "Premier coaching institute in Indore for JEE, NEET, Foundation and competitive exam aspirants. Founder-led mentorship, scientific pedagogy and proven results.",
  keywords:
    "Winners Edge Academy, coaching institute in Indore, JEE coaching Indore, NEET coaching Indore, CUET coaching Indore, school coaching Indore, government exam preparation Indore",
  phonePrimary: "7389389333",
  phoneSecondary: "9691686649",
  phoneDisplayPrimary: "+91 73893 89333",
  phoneDisplaySecondary: "+91 96916 86649",
  whatsapp: "917389389333",
  email: "winnersedgeacademy26@gmail.com",
  addressLine1: "Scheme No. 114, Part 1, Second Floor",
  addressLine2: "Near Atulya Medipharma",
  city: "Indore",
  region: "Madhya Pradesh",
  postalCode: "452010",
  country: "IN",
  get address() {
    return `${this.addressLine1}, ${this.addressLine2}, ${this.city}, ${this.region} – ${this.postalCode}`;
  },
  get mapEmbed() {
    return `https://www.google.com/maps?q=${encodeURIComponent(
      "2 nd floor, Nayi sadak, Vijay Nagar, Part I, Scheme No 114, Indore, Madhya Pradesh 452010, India",
    )}&output=embed`;
  },
  get mapDirections() {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      "Winners Edge Academy, Scheme No 114 Part 1, Indore, Madhya Pradesh 452010",
    )}`;
  },
};

export const SOCIALS = {
  youtube: {
    label: "YouTube",
    handle: "Winnersedgeacademy26",
    url: "https://www.youtube.com/channel/UCo9I-A7X2VeJNdHXenby9Ew",
  },
  facebook: {
    label: "Facebook",
    handle: "Winners Edge Academy",
    url: "https://www.facebook.com/people/Winners-Edge-Academy/61590801030025/",
  },
  instagram: {
    label: "Instagram",
    handle: "WinnersEdgeAcademy_26",
    url: "https://www.instagram.com/winnersedgeacademy/",
  },
  twitter: { label: "Twitter / X", handle: "Coming Soon", url: "#", comingSoon: true },
};

export type Course = {
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  duration: string;
  mode: string;
  description: string;
  highlights: string[];
  modules: { title: string; detail: string }[];
  keywords: string[];
  ctaLabel: string;
  ctaHref: string;
  faqs: { q: string; a: string }[];
};

type CourseSeed = Omit<Course, "faqs"> & { audience: string };

function course(seed: CourseSeed): Course {
  return {
    ...seed,
    ctaHref: "/contact",
    faqs: [
      {
        q: `Who should consider ${seed.title}?`,
        a: `Students looking for structured ${seed.badge.toLowerCase()} preparation in Indore with regular tests, personal mentorship and a clear improvement plan should consider this program.`,
      },
      {
        q: `How does Winners Edge Academy support admissions for ${seed.title}?`,
        a: `We combine counselling, diagnostics and a clear study roadmap so each student is placed in the right batch with the right support.`,
      },
    ],
  };
}

export const COURSES: Course[] = [
  course({
    slug: "jee-main",
    title: "JEE Main",
    badge: "Engineering Entrance",
    tagline: "Foundation to advanced problem-solving for engineering aspirants.",
    duration: "12-24 months",
    mode: "Classroom + Hybrid",
    description:
      "JEE Main coaching in Indore built around NCERT-first concepts, exam-speed practice and strong percentile improvement for PCM students.",
    highlights: [
      "NCERT-aligned concepts",
      "Timed practice sets",
      "Aptitude-focused strategy",
      "Regular parent reviews",
    ],
    modules: [
      {
        title: "Physics",
        detail:
          "Mechanics, electricity, optics and modern physics with concept maps and test drills.",
      },
      {
        title: "Chemistry",
        detail:
          "Physical, organic and inorganic chemistry with NCERT-first revision and daily practice.",
      },
      {
        title: "Mathematics",
        detail:
          "Algebra, calculus, coordinate geometry and probability with speed-building exercises.",
      },
    ],
    keywords: [
      "JEE Main coaching Indore",
      "engineering entrance coaching",
      "PCM coaching",
      "JEE Main syllabus",
    ],
    ctaLabel: "Book JEE Main Counselling",
    audience: "engineering entrance",
  }),
  course({
    slug: "jee-advanced",
    title: "JEE Advanced",
    badge: "Engineering Entrance",
    tagline: "Advanced-level mastery for IIT aspirants.",
    duration: "24 months",
    mode: "Classroom + Hybrid",
    description:
      "An intensive JEE Advanced program in Indore focused on deep conceptual mastery, analytical problem solving and high-order question practice.",
    highlights: [
      "Deep concept mapping",
      "Rank-oriented test series",
      "Doubt support sessions",
      "Mentor-led weekly planning",
    ],
    modules: [
      {
        title: "Physics",
        detail: "Derivation-led mechanics, electromagnetism, thermodynamics and modern physics.",
      },
      {
        title: "Chemistry",
        detail: "Organic, inorganic and physical chemistry with IIT-level question selection.",
      },
      {
        title: "Mathematics",
        detail: "High-difficulty problem solving across calculus, algebra and coordinate geometry.",
      },
    ],
    keywords: [
      "JEE Advanced coaching Indore",
      "IIT preparation",
      "advanced PCM coaching",
      "engineering rank coaching",
    ],
    ctaLabel: "Talk to a JEE Mentor",
    audience: "engineering entrance",
  }),
  course({
    slug: "neet",
    title: "NEET",
    badge: "Medical Entrance",
    tagline: "NCERT-first preparation for medical college aspirants.",
    duration: "24 months",
    mode: "Classroom + Hybrid",
    description:
      "A NEET coaching track in Indore designed for Biology, Physics and Chemistry mastery with NCERT-line study, revision cycles and mock analysis.",
    highlights: [
      "NCERT line-by-line learning",
      "Biology focus",
      "High-yield revisions",
      "Test analytics",
    ],
    modules: [
      {
        title: "Biology",
        detail: "Botany and Zoology with diagrams, recall sheets and regular chapter tests.",
      },
      {
        title: "Chemistry",
        detail: "Reaction understanding, numericals and revision-friendly chemistry notes.",
      },
      {
        title: "Physics",
        detail: "Targeted numericals and formula-based accuracy practice for NEET aspirants.",
      },
    ],
    keywords: [
      "NEET coaching Indore",
      "medical entrance coaching",
      "biology coaching",
      "NEET syllabus",
    ],
    ctaLabel: "Book NEET Counselling",
    audience: "medical entrance",
  }),
  course({
    slug: "pnst",
    title: "PNST",
    badge: "Nursing Entrance",
    tagline: "Focused preparation for pre-nursing entrance success.",
    duration: "6-12 months",
    mode: "Classroom",
    description:
      "PNST coaching in Indore for students aiming at nursing colleges, with subject coverage, exam practice and clear admission guidance.",
    highlights: [
      "Entrance-pattern practice",
      "Subject consolidation",
      "Fast revision notes",
      "Guided doubt clearing",
    ],
    modules: [
      {
        title: "Science Basics",
        detail: "High-yield physics, chemistry and biology concepts for nursing entrance exams.",
      },
      {
        title: "Quantitative Aptitude",
        detail: "Arithmetic, reasoning and speed practice with exam-style questions.",
      },
      {
        title: "English and GK",
        detail: "Reading comprehension, vocabulary and general awareness for entrance screening.",
      },
    ],
    keywords: [
      "PNST coaching Indore",
      "nursing entrance coaching",
      "pre nursing test coaching",
      "PNST preparation",
    ],
    ctaLabel: "Enquire About PNST",
    audience: "nursing entrance",
  }),
  course({
    slug: "gnm",
    title: "GNM",
    badge: "Nursing Entrance",
    tagline: "Entry-focused coaching for general nursing and midwifery aspirants.",
    duration: "6-12 months",
    mode: "Classroom",
    description:
      "A GNM preparation program in Indore that combines entrance practice, interview readiness and academic support for nursing aspirants.",
    highlights: [
      "Admission guidance",
      "Practice tests",
      "Interview readiness",
      "Foundation building",
    ],
    modules: [
      {
        title: "Core Science",
        detail: "Biology, chemistry and physics essentials for entrance success.",
      },
      {
        title: "Reasoning",
        detail: "Logical reasoning and aptitude with quick-fire practice drills.",
      },
      {
        title: "Communication Skills",
        detail: "English comprehension and student confidence building for interviews.",
      },
    ],
    keywords: [
      "GNM coaching Indore",
      "nursing admission coaching",
      "GNM entrance preparation",
      "nursing course Indore",
    ],
    ctaLabel: "Enquire About GNM",
    audience: "nursing entrance",
  }),
  course({
    slug: "cuet",
    title: "CUET",
    badge: "University Entrance",
    tagline: "Targeted preparation for central university admissions.",
    duration: "6-12 months",
    mode: "Classroom + Hybrid",
    description:
      "CUET coaching in Indore with section-wise practice, language support and aptitude training for university aspirants.",
    highlights: [
      "Section-wise mock tests",
      "Language practice",
      "General test drills",
      "Admission strategy",
    ],
    modules: [
      {
        title: "Language",
        detail:
          "Reading comprehension, grammar and vocabulary practice for CUET language sections.",
      },
      {
        title: "Domain Subjects",
        detail: "Class-aligned subject revision with test-focused coverage.",
      },
      { title: "General Test", detail: "Quantitative aptitude, reasoning and current awareness." },
    ],
    keywords: [
      "CUET coaching Indore",
      "university entrance coaching",
      "CUET preparation",
      "central university admission",
    ],
    ctaLabel: "Book CUET Guidance",
    audience: "university entrance",
  }),
  course({
    slug: "class-6-10-all-subjects",
    title: "Class 6 to 10 (All Subjects)",
    badge: "School Programs",
    tagline: "Academic support across the full school curriculum.",
    duration: "Annual",
    mode: "Classroom",
    description:
      "A comprehensive school support program in Indore for Classes 6 to 10 across all subjects, with concept clarity and exam preparation.",
    highlights: [
      "All-subject coverage",
      "Homework support",
      "Concept clarity",
      "Regular assessments",
    ],
    modules: [
      {
        title: "Mathematics and Science",
        detail:
          "Strong foundations, problem-solving and practical understanding for school success.",
      },
      {
        title: "English and Languages",
        detail: "Grammar, reading, writing and communication support.",
      },
      {
        title: "Social Studies",
        detail: "History, geography and civics revision with exam-focused note making.",
      },
    ],
    keywords: [
      "Class 6 to 10 coaching Indore",
      "school tuition Indore",
      "all subjects coaching",
      "school support program",
    ],
    ctaLabel: "Enquire for School Support",
    audience: "school",
  }),
  course({
    slug: "cbse-board",
    title: "CBSE Board",
    badge: "School Programs",
    tagline: "Board-focused support for CBSE students.",
    duration: "Annual",
    mode: "Classroom",
    description:
      "CBSE board coaching in Indore for exam-oriented revision, concept reinforcement and confident preparation across key subjects.",
    highlights: [
      "Board pattern practice",
      "NCERT-centered teaching",
      "Revision plans",
      "Exam writing strategy",
    ],
    modules: [
      {
        title: "Science",
        detail: "Physics, chemistry and biology concepts aligned with the CBSE framework.",
      },
      {
        title: "Mathematics",
        detail: "Step-by-step problem solving and board-style question practice.",
      },
      { title: "Languages and SST", detail: "Structured revision for English and social studies." },
    ],
    keywords: [
      "CBSE board coaching Indore",
      "CBSE tuition",
      "NCERT coaching",
      "board exam preparation",
    ],
    ctaLabel: "Talk to a Board Mentor",
    audience: "school",
  }),
  course({
    slug: "mp-board",
    title: "MP Board",
    badge: "School Programs",
    tagline: "MP Board revision and exam preparation with local context.",
    duration: "Annual",
    mode: "Classroom",
    description:
      "MP Board coaching in Indore for students who need focused subject revision, practice papers and exam confidence.",
    highlights: [
      "Board syllabus coverage",
      "Practice papers",
      "Local curriculum support",
      "Focused revision",
    ],
    modules: [
      {
        title: "Core Subjects",
        detail: "Mathematics, science and languages with practical exam-oriented support.",
      },
      {
        title: "Social Science",
        detail: "History, civics and geography with concise revision material.",
      },
      { title: "Evaluation Practice", detail: "Previous-year papers and timed mock tests." },
    ],
    keywords: [
      "MP Board coaching Indore",
      "MP Board tuition",
      "board exam coaching",
      "school coaching Indore",
    ],
    ctaLabel: "Enquire for MP Board",
    audience: "school",
  }),
  course({
    slug: "class-11-pcm",
    title: "Class 11 PCM",
    badge: "Senior Secondary",
    tagline: "A strong PCM base for engineering aspirants.",
    duration: "Annual",
    mode: "Classroom + Hybrid",
    description:
      "Class 11 PCM coaching in Indore designed to build mathematical fluency and science fundamentals for competitive exam success.",
    highlights: [
      "Foundation for JEE",
      "Concept-first pedagogy",
      "Regular testing",
      "Doubt support",
    ],
    modules: [
      {
        title: "Physics",
        detail: "Motion, laws, work-energy and thermodynamics with strong conceptual grounding.",
      },
      {
        title: "Chemistry",
        detail: "Atomic structure, bonding and introductory organic chemistry.",
      },
      {
        title: "Mathematics",
        detail: "Sets, functions, trigonometry and algebraic skill-building.",
      },
    ],
    keywords: [
      "Class 11 PCM coaching Indore",
      "11th PCM tuition",
      "JEE foundation",
      "senior secondary coaching",
    ],
    ctaLabel: "Plan Class 11 PCM",
    audience: "senior secondary",
  }),
  course({
    slug: "class-11-pcb",
    title: "Class 11 PCB",
    badge: "Senior Secondary",
    tagline: "Biology-led science support for medical aspirants.",
    duration: "Annual",
    mode: "Classroom + Hybrid",
    description:
      "Class 11 PCB coaching in Indore for students preparing for NEET while strengthening school board performance.",
    highlights: ["Biology foundation", "NEET runway", "Classroom clarity", "Chapter-wise tests"],
    modules: [
      {
        title: "Physics",
        detail:
          "Core mechanics and thermodynamics with examples built for biology-stream students.",
      },
      { title: "Chemistry", detail: "Bonding, periodicity and introductory organic chemistry." },
      {
        title: "Biology",
        detail: "Cell biology, plant and human physiology, genetics and diversity.",
      },
    ],
    keywords: [
      "Class 11 PCB coaching Indore",
      "11th PCB tuition",
      "NEET foundation",
      "medical aspirant coaching",
    ],
    ctaLabel: "Plan Class 11 PCB",
    audience: "senior secondary",
  }),
  course({
    slug: "class-11-commerce",
    title: "Class 11 Commerce",
    badge: "Senior Secondary",
    tagline: "Commerce fundamentals with career-ready clarity.",
    duration: "Annual",
    mode: "Classroom",
    description:
      "Class 11 Commerce coaching in Indore for Accountancy, Business Studies and Economics with strong fundamentals and exam preparation.",
    highlights: [
      "Conceptual clarity",
      "Business awareness",
      "Accountancy practice",
      "School exam support",
    ],
    modules: [
      {
        title: "Accountancy",
        detail: "Journal entries, ledger basics and financial statement preparation.",
      },
      {
        title: "Business Studies",
        detail: "Business environment, organisation and management concepts.",
      },
      {
        title: "Economics",
        detail: "Statistics, microeconomics basics and application-based understanding.",
      },
    ],
    keywords: [
      "Class 11 commerce coaching Indore",
      "commerce tuition",
      "accountancy coaching",
      "economics tuition",
    ],
    ctaLabel: "Plan Class 11 Commerce",
    audience: "senior secondary",
  }),
  course({
    slug: "class-12-pcm",
    title: "Class 12 PCM",
    badge: "Senior Secondary",
    tagline: "Board plus competitive exam readiness.",
    duration: "Annual",
    mode: "Classroom + Hybrid",
    description:
      "Class 12 PCM coaching in Indore combining board preparation with JEE-level practice for students targeting engineering pathways.",
    highlights: ["Board success", "Competitive overlap", "Revision plans", "Targeted mocks"],
    modules: [
      {
        title: "Physics",
        detail: "Electrostatics, current electricity, optics and modern physics revision.",
      },
      {
        title: "Chemistry",
        detail: "Solutions, electrochemistry, organic reactions and physical chemistry numericals.",
      },
      {
        title: "Mathematics",
        detail: "Calculus, vectors, three-dimensional geometry and probability.",
      },
    ],
    keywords: [
      "Class 12 PCM coaching Indore",
      "12th PCM tuition",
      "JEE board preparation",
      "PCM board coaching",
    ],
    ctaLabel: "Plan Class 12 PCM",
    audience: "senior secondary",
  }),
  course({
    slug: "class-12-pcb",
    title: "Class 12 PCB",
    badge: "Senior Secondary",
    tagline: "NEET-focused support for final-year biology students.",
    duration: "Annual",
    mode: "Classroom + Hybrid",
    description:
      "Class 12 PCB coaching in Indore for students balancing board examinations with NEET preparation and last-mile revision.",
    highlights: ["NCERT mastery", "NEET revision", "Board support", "Timed assessments"],
    modules: [
      {
        title: "Physics",
        detail: "Electrostatics, modern physics and numericals for final-year practice.",
      },
      {
        title: "Chemistry",
        detail: "Solutions, kinetics, coordination compounds and organic chemistry.",
      },
      { title: "Biology", detail: "Genetics, ecology, biotechnology and human physiology." },
    ],
    keywords: [
      "Class 12 PCB coaching Indore",
      "12th PCB tuition",
      "NEET board coaching",
      "biology coaching Indore",
    ],
    ctaLabel: "Plan Class 12 PCB",
    audience: "senior secondary",
  }),
  course({
    slug: "class-12-commerce",
    title: "Class 12 Commerce",
    badge: "Senior Secondary",
    tagline: "Board-exam readiness for commerce students.",
    duration: "Annual",
    mode: "Classroom",
    description:
      "Class 12 Commerce coaching in Indore with exam-focused teaching for Accountancy, Business Studies and Economics.",
    highlights: [
      "Board exam strategy",
      "Application-based learning",
      "Revision support",
      "Strong subject practice",
    ],
    modules: [
      {
        title: "Accountancy",
        detail: "Financial statements, partnership accounts and analysis-based questions.",
      },
      {
        title: "Business Studies",
        detail: "Management principles, business finance and marketing fundamentals.",
      },
      {
        title: "Economics",
        detail: "Macro and Indian economic development with answer-writing support.",
      },
    ],
    keywords: [
      "Class 12 commerce coaching Indore",
      "12th commerce tuition",
      "accountancy coaching Indore",
      "commerce board exam",
    ],
    ctaLabel: "Plan Class 12 Commerce",
    audience: "senior secondary",
  }),
  course({
    slug: "railway-exams",
    title: "Railway Exams",
    badge: "Government Exam Preparation",
    tagline: "Aptitude, reasoning and exam discipline for railway recruitment.",
    duration: "6-12 months",
    mode: "Classroom",
    description:
      "Railway exam coaching in Indore with quantitative aptitude, reasoning, English and general studies preparation for competitive recruitment.",
    highlights: ["Aptitude practice", "Reasoning drills", "GK coverage", "Speed tests"],
    modules: [
      {
        title: "Mathematics",
        detail: "Arithmetic, number systems and time-bound problem solving.",
      },
      { title: "Reasoning", detail: "Series, coding, puzzles and spatial reasoning practice." },
      { title: "General Awareness", detail: "Current affairs, static GK and exam-relevant facts." },
    ],
    keywords: [
      "Railway exam coaching Indore",
      "government exam preparation",
      "RRB coaching",
      "competitive exam coaching",
    ],
    ctaLabel: "Prepare for Railway Exams",
    audience: "government exam",
  }),
  course({
    slug: "bank-exams",
    title: "Bank Exams",
    badge: "Government Exam Preparation",
    tagline: "Speed, accuracy and interview readiness for bank aspirants.",
    duration: "6-12 months",
    mode: "Classroom + Hybrid",
    description:
      "Bank exam coaching in Indore for IBPS, SBI and other banking entrances, with strong focus on aptitude, reasoning and English.",
    highlights: ["Quant practice", "English support", "Reasoning speed", "Mock interviews"],
    modules: [
      {
        title: "Quantitative Aptitude",
        detail: "Arithmetic, DI and calculation speed improvement.",
      },
      {
        title: "Reasoning Ability",
        detail: "Puzzles, arrangements and logical reasoning with test sheets.",
      },
      {
        title: "English Language",
        detail: "Grammar, comprehension and banking-vocabulary practice.",
      },
    ],
    keywords: [
      "Bank exam coaching Indore",
      "IBPS coaching",
      "SBI exam preparation",
      "banking exam coaching",
    ],
    ctaLabel: "Prepare for Bank Exams",
    audience: "government exam",
  }),
  course({
    slug: "ssc-cgl",
    title: "SSC CGL",
    badge: "Government Exam Preparation",
    tagline: "High-accuracy preparation for SSC CGL aspirants.",
    duration: "6-12 months",
    mode: "Classroom",
    description:
      "SSC CGL coaching in Indore covering quantitative aptitude, English, reasoning and general awareness with repeated mock practice.",
    highlights: ["Tier-wise strategy", "Practice tests", "Accuracy drills", "Revision notes"],
    modules: [
      {
        title: "Quantitative Aptitude",
        detail: "Percentages, ratios, algebra and data interpretation.",
      },
      { title: "English", detail: "Vocabulary, grammar and comprehension for SSC patterns." },
      {
        title: "Reasoning and GK",
        detail: "Reasoning sets, static GK and current affairs revision.",
      },
    ],
    keywords: [
      "SSC CGL coaching Indore",
      "SSC preparation",
      "government exam coaching",
      "SSC CGL syllabus",
    ],
    ctaLabel: "Prepare for SSC CGL",
    audience: "government exam",
  }),
  course({
    slug: "abacus",
    title: "Abacus",
    badge: "Skill Development",
    tagline: "Early mental-math training for sharp calculation speed.",
    duration: "Short-term program",
    mode: "Classroom",
    description:
      "Abacus coaching in Indore for children who need faster mental arithmetic, concentration improvement and confidence in numbers.",
    highlights: [
      "Mental math speed",
      "Concentration building",
      "Child-friendly learning",
      "Skill development",
    ],
    modules: [
      {
        title: "Mental Calculation",
        detail: "Addition, subtraction, multiplication and division with structured practice.",
      },
      {
        title: "Focus Building",
        detail: "Attention and memory exercises to support learning confidence.",
      },
      {
        title: "Interactive Drills",
        detail: "Activity-based sessions designed for younger learners.",
      },
    ],
    keywords: [
      "Abacus coaching Indore",
      "mental math classes",
      "skill development for children",
      "abacus classes",
    ],
    ctaLabel: "Enroll in Abacus",
    audience: "skill development",
  }),
  course({
    slug: "spoken-english",
    title: "Spoken English",
    badge: "Skill Development",
    tagline: "Confidence-building communication training.",
    duration: "Short-term program",
    mode: "Classroom",
    description:
      "Spoken English classes in Indore focused on fluency, grammar, vocabulary and practical communication for students and young professionals.",
    highlights: [
      "Fluency practice",
      "Grammar support",
      "Vocabulary building",
      "Real-life conversation",
    ],
    modules: [
      {
        title: "Grammar and Sentence Building",
        detail: "Core sentence patterns and usage for accurate speaking.",
      },
      {
        title: "Conversation Practice",
        detail: "Daily speaking tasks and guided role-play sessions.",
      },
      {
        title: "Vocabulary and Pronunciation",
        detail: "Word banks, pronunciation drills and confidence coaching.",
      },
    ],
    keywords: [
      "spoken English classes Indore",
      "English speaking course",
      "communication skills training",
      "spoken English coaching",
    ],
    ctaLabel: "Join Spoken English",
    audience: "skill development",
  }),
  course({
    slug: "computer-courses",
    title: "Computer Courses",
    badge: "Skill Development",
    tagline: "Digital skills for school and career growth.",
    duration: "Short-term program",
    mode: "Lab + Classroom",
    description:
      "Computer courses in Indore for digital literacy, productivity tools and practical computer fundamentals for students and beginners.",
    highlights: ["Practical labs", "Productivity tools", "Digital literacy", "Career-ready skills"],
    modules: [
      {
        title: "Computer Basics",
        detail: "Hardware, software, internet safety and digital fundamentals.",
      },
      { title: "Office Tools", detail: "Document creation, spreadsheets and presentation skills." },
      {
        title: "Applied Practice",
        detail: "Real-world exercises to build confidence with technology.",
      },
    ],
    keywords: [
      "computer courses Indore",
      "digital skills classes",
      "computer training",
      "basic computer course",
    ],
    ctaLabel: "Explore Computer Courses",
    audience: "skill development",
  }),
];

export const FOUNDER = {
  name: "Mr. Vishwadeep Parashari",
  designation: "Founder & Director",
  experience: "25+ years mentoring competitive-exam aspirants",
  expertise: ["Mathematics", "Quantitative Aptitude", "Career Mentorship"],
  intro:
    "An educator-entrepreneur committed to building India's most personal and result-driven coaching environment. He personally mentors every batch at Winners Edge Academy.",
  message:
    "When I founded Winners Edge Academy, I had one belief — that every student in Indore deserves the same quality of mentorship that top metro cities offer. Today, we deliver that promise through small batches, scientific teaching, and a culture where students are never just a roll number. Your child's success is my personal commitment.",
  mission:
    "To transform ambitious students into confident achievers through ethical, individualised and outcome-focused coaching.",
  vision: "To be Central India's most trusted destination for JEE, NEET and Foundation excellence.",
};

export const FACULTY = [
  {
    initials: "RS",
    name: FOUNDER.name,
    subject: "Mathematics & Mentorship",
    credential: "Founder · 25+ years experience",
    isFounder: true,
  },
  {
    initials: "VK",
    name: "Dr. Vikram Kapoor",
    subject: "Physics",
    credential: "Ex-IIT Madras, 22 yrs experience",
  },
  {
    initials: "SM",
    name: "Prof. Shalini Mehta",
    subject: "Mathematics",
    credential: "Author, Advanced Calculus",
  },
  {
    initials: "AR",
    name: "Dr. Anika Rao",
    subject: "Organic Chemistry",
    credential: "PhD, IISc Bangalore",
  },
  {
    initials: "RG",
    name: "Rajeev Ghosh",
    subject: "Biology",
    credential: "AIIMS alumnus, 18 yrs faculty",
  },
  {
    initials: "PN",
    name: "Pranav Nair",
    subject: "Physical Chemistry",
    credential: "Ex-FIITJEE, 15 yrs",
  },
  {
    initials: "IT",
    name: "Isha Tandon",
    subject: "Mathematics",
    credential: "IIT Bombay, gold medallist",
  },
];

export const TESTIMONIALS = [
  {
    initials: "AM",
    name: "Arjun Mehta",
    achievement: "AIR 14 · JEE Advanced ",
    exam: "JEE Advanced",
    rank: "AIR 14",
    quote:
      "The mentorship at Winners Edge is unparalleled. They focus on conceptual clarity that lasts a lifetime — not just exam tricks.",
  },
  {
    initials: "SD",
    name: "Manav Mulchandani",
    achievement: "AIR 29 · NEET UG ",
    exam: "NEET UG",
    rank: "AIR 29",
    quote:
      "A perfect blend of technology and traditional teaching. The test series were a true game-changer in my preparation.",
  },
  {
    initials: "RG",
    name: "Rohan Gupta",
    achievement: "Top 0.1% · NTSE ",
    exam: "NTSE",
    rank: "Top 0.1%",
    quote:
      "The curriculum is intense but rewarding. The faculty are always available for doubt-clearing — even late nights.",
  },
  {
    initials: "PV",
    name: "Priya Verma",
    achievement: "AIR 11 · NEET UG ",
    exam: "NEET UG",
    rank: "AIR 11",
    quote:
      "The Botany faculty made the densest chapters feel intuitive. I walked into the exam hall calm and prepared.",
  },
  {
    initials: "AS",
    name: "Aditya Sharma",
    achievement: "AIR 04 · JEE Advanced ",
    exam: "JEE Advanced",
    rank: "AIR 04",
    quote:
      "Winners Edge taught me how to think, not just what to solve. That mindset is what got me into IIT Bombay CSE.",
  },
];

export const RESULTS = [
  { rank: "AIR 04", name: "Aditya Sharma", exam: "JEE Advanced ", placed: "IIT Bombay · CSE" },
  { rank: "AIR 11", name: "Priya Verma", exam: "NEET UG ", placed: "AIIMS Delhi" },
  { rank: "AIR 14", name: "Arjun Mehta", exam: "JEE Advanced ", placed: "IIT Delhi · EE" },
  {
    rank: "AIR 27",
    name: "Rohan Deshmukh",
    exam: "JEE Advanced ",
    placed: "IIT Kanpur · Mech",
  },
  { rank: "AIR 29", name: "Manav Mulchandani", exam: "NEET UG ", placed: "MAMC Delhi" },
  { rank: "AIR 41", name: "Karthik Iyer", exam: "JEE Advanced ", placed: "IIT Madras · CSE" },
  { rank: "AIR 58", name: "Neha Singh", exam: "NEET UG ", placed: "JIPMER Puducherry" },
  { rank: "AIR 73", name: "Vikrant Joshi", exam: "JEE Advanced ", placed: "IIT Roorkee · EE" },
];

export const FAQS = [
  {
    q: "Where is Winners Edge Academy located in Indore?",
    a: `We are at ${"Scheme No. 114, Part 1, Second Floor, Near Atulya Medipharma, Indore, Madhya Pradesh – 452010"}. Walk in anytime between 9 AM and 7 PM or call 7389389333 to schedule a visit.`,
  },
  {
    q: "What makes Winners Edge different from other coaching institutes in Indore?",
    a: "Founder-led mentorship, small-batch teaching (12:1 ratio) and adaptive diagnostics. Every student gets a personalised roadmap rather than a one-size-fits-all syllabus.",
  },
  {
    q: "Do you offer scholarships?",
    a: "Yes. Our annual scholarship test offers up to 100% fee waivers based on merit. We also have need-based assistance for deserving students.",
  },
  {
    q: "What is the admission process?",
    a: "Submit an enquiry, attend a free counselling session, take a short diagnostic, and enrol in the program best matched to your goals.",
  },
  {
    q: "Are batches available online?",
    a: "Yes — our Hybrid model lets you attend live classes online or in person, with full recording access for revision.",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  body: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-crack-jee-advanced-2025",
    title: "How to Crack JEE Advanced 2025: A Realistic 12-Month Plan",
    excerpt:
      "A month-by-month playbook from our top-rank faculty — covering syllabus pacing, mock-test cadence, and burnout-proof study rhythms.",
    date: "2024-11-12",
    readTime: "9 min read",
    category: "JEE Strategy",
    body: [
      "Cracking JEE Advanced is less about raw hours and more about deliberate practice. Our toppers consistently follow a 12-month rhythm that compounds steadily — and avoids the late-stage burnout that derails so many capable students.",
      "Months 1–3 are for conceptual depth. Build NCERT fluency, layer in HC Verma and RD Sharma, and resist the urge to start mock tests too early.",
      "Months 4–8 are the engine. This is where weekly tests, error logs and topic-wise mastery come together. Track every silly mistake — patterns will emerge.",
      "Months 9–12 are the finishing school. Full-length mocks twice a week, strategic revision, sleep discipline, and an honest review session with a mentor every weekend.",
    ],
  },
  {
    slug: "neet-biology-high-yield-chapters",
    title: "NEET Biology: The 12 High-Yield Chapters That Decide Your Rank",
    excerpt:
      "A data-driven breakdown of the chapters that contribute the most marks year after year — and how to master each one.",
    date: "2024-10-28",
    readTime: "7 min read",
    category: "NEET Strategy",
    body: [
      "Biology accounts for half your NEET score. Yet most aspirants spread effort uniformly across all 38 chapters — a costly mistake.",
      "Our analysis of the last 8 NEET papers shows 12 chapters consistently deliver 60% of the marks. Genetics, Human Physiology, Plant Physiology, Ecology and Cell Biology dominate.",
      "Mastering these doesn't mean ignoring the rest — it means earning rank-shifting marks first, then sweeping the long tail.",
    ],
  },
  {
    slug: "managing-exam-anxiety",
    title: "Beating Exam-Day Anxiety: A Mentor's Checklist",
    excerpt:
      "Practical, research-backed techniques our mentors share with students the week before a competitive exam.",
    date: "2024-10-05",
    readTime: "5 min read",
    category: "Wellness",
    body: [
      "Exam anxiety is normal — but unchecked, it can cost you 30+ marks on a paper you've prepared for diligently.",
      "Sleep is the most underrated lever. Trying to cram on the night before reliably hurts recall.",
      "Build a 5-minute pre-exam ritual: a slow breath cycle, a single empowering thought, and the first 5 questions you'll attempt — chosen in advance.",
    ],
  },
];
