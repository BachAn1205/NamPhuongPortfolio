export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  role: string;
  location: string;
  period: string;
  category: string;
  description: string;
  bulletPoints: string[];
  metrics?: { label: string; value: string }[];
  materials?: string[];
  reflectionPending?: boolean;
}

export interface ArtisticWork {
  id: string;
  title: string;
  subtitle?: string;
  role: string;
  location: string;
  year: string;
  category: string;
  description: string;
  highlights: string[];
  availableMaterials?: string[];
  reflectionPending?: boolean;
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface HonorItem {
  title: string;
  organization: string;
  year: string;
  rank?: string;
}

export const personalProfile = {
  name: "Đỗ Vũ Nam Phương",
  nameEnglish: "Do Vu Nam Phuong",
  title: "History-Specialized High School Student",
  school: "Hanoi - Amsterdam High School for the Gifted",
  cohort: "Class of 2027",
  location: "Hanoi, Vietnam",
  field: "Khoa học xã hội (Social Sciences)",
  gpa: {
    grade10: "9.4 / 10.0",
    grade11: "9.6 / 10.0",
    grade12: "In progress",
  },
  ielts: "7.5",
  languages: [
    { name: "Vietnamese", level: "Native" },
    { name: "English", level: "Advanced academic proficiency (IELTS 7.5)" },
  ],
  coreSkills: [
    "Community mobilization",
    "Public speaking",
    "Curriculum design",
    "Historical inquiry",
    "Cross-team operations",
  ],
};

export const educationImpactProjects: ProjectItem[] = [
  {
    id: "hshk",
    title: "High School Help Kit (HSHK)",
    subtitle: "Student-run educational community supporting Grade 9 candidates",
    role: "Head of Speakers Department (prev. History Group Leader & Member)",
    location: "Hanoi, Vietnam",
    period: "2024 - Present",
    category: "Peer Education & Community Support",
    description:
      "High School Help Kit is a student-run educational community supporting Grade 9 candidates across Hanoi through high-stakes public and specialized high school admissions.",
    bulletPoints: [
      "Managed 14+ Facebook study groups (7,000–16,000 members per group; 70,000+ project followers), sustaining 17+ monthly academic posts per group over 8 months (averaging 450 students reached per post) alongside 14 active advising chat groups and mental-health initiatives (Letters to You).",
      "Co-managed Unboxing Day 2025 for nearly 600 students and parents, integrating 1-on-1 consultations, 6 specialized high school rooms, an interactive Museum space, and guidance sessions with psychologists and nutritionists.",
      "Led the History Subject Group to curate 100+ free study files and publish 50+ academic and orientation articles (2024–2025), directly guiding 100+ Grade 9 candidates.",
      "Delivered live exam-strategy sessions to 550+ students as a 1-on-1 Speaker (Unboxing Day 2024, 50+ students) and Museum Speaker (Maska 2025, 500+ students).",
    ],
    metrics: [
      { label: "Project Followers", value: "70,000+" },
      { label: "Study Groups Managed", value: "14+" },
      { label: "Unboxing Day Attendees", value: "600" },
      { label: "Students Guided Live", value: "550+" },
    ],
  },
  {
    id: "advisor-advisee",
    title: "Advisor x Advisee 2025",
    subtitle: "Pro-bono academic mentorship & entrance exam tutoring",
    role: "History & Literature Volunteer Tutor",
    location: "Hanoi, Vietnam",
    period: "2025",
    category: "Pro-Bono Tutoring",
    description:
      "Provided free History and Literature tutoring to [X] underprivileged Grade 9 students preparing for Hanoi's competitive public and specialized high school entrance examinations.",
    bulletPoints: [
      "Authored structured lesson plans and instructional slide decks from scratch to expand organized exam preparation beyond paid tutoring centers.",
      "Delivered individualized tutoring sessions addressing both academic mastery and psychological readiness under high-stakes entrance exams.",
    ],
    reflectionPending: true,
  },
];

export const artisticWorks: ArtisticWork[] = [
  {
    id: "gala-25",
    title: "Nhạc kịch GALA'25: Hồi Ức Vỡ",
    subtitle: "Shattered Memories — Original Stage Musical",
    role: 'Lead Actress ("Clara")',
    location: "Hanoi - Amsterdam High School, Hanoi, Vietnam",
    year: "2025",
    category: "Stage Musical",
    description:
      'Anchored an original stage musical set in late 20th-century America, portraying Clara, a young woman confronting past trauma and lost memories, to explore themes of family, personal ideals, and emotional healing before [X]+ attendees.',
    highlights: [
      'Conducted socio-historical research on late 20th-century American society and trauma psychology to ground character interpretation across [X] months of rehearsals.',
      'Delivered live dramatic acting and musical vocal performances embodying the emotional nuance of psychological healing.',
    ],
    availableMaterials: ["Performance Video", "Production Catalogue"],
    reflectionPending: true,
  },
  {
    id: "hanoi-cultural",
    title: "Hanoi Cultural Exploration Project",
    subtitle: "Promotional Short Video for Grade 12 Campaign",
    role: "Content Researcher & Co-Producer",
    location: "Hanoi, Vietnam",
    year: "2026",
    category: "Visual Storytelling",
    description:
      "Researched and compiled [X] everyday cultural practices of Hanoi residents into a [X]-minute promotional short video for Grade 12, generating [X]+ views and connecting grassroots urban routines to youth identity.",
    highlights: [
      "Field research into authentic urban traditions and living heritage across Hanoi's historic quarters.",
      "Cinematic synthesis connecting youth self-expression with ancestral cultural continuity.",
    ],
    availableMaterials: ["Short Video"],
  },
  {
    id: "historical-reenactment",
    title: "Historical Stage Reenactment",
    subtitle: "History Cohort Showcase — Annual Cultural Competition",
    role: "Co-Creator & Production Coordinator",
    location: "Hanoi - Amsterdam High School, Hanoi, Vietnam",
    year: "2025",
    category: "Cultural Reenactment",
    description:
      "Co-developed the narrative concept, staging, and physical props with [X] cohort members for a live historical reenactment intertwining Vietnamese heritage with maternal resilience, reaching [X]+ students and faculty.",
    highlights: [
      "Intertwined documented historical accounts with dramatic storytelling celebrating Vietnamese maternal resilience.",
      "Coordinated production staging, authentic costumes, and live stage dynamics under competition standards.",
    ],
    availableMaterials: ["Performance Video"],
  },
  {
    id: "classical-piano",
    title: "Classical Piano Performance & Private Training",
    subtitle: "12+ Years of Independent Classical Pianism",
    role: "Independent Student (1-on-1 Tutelage)",
    location: "Hanoi, Vietnam",
    year: "2013 - Present",
    category: "Classical Music",
    description:
      "Pursued 12+ years of individualized classical piano training since age four via private mentorship, cultivating advanced musicality and independent practice habits outside formal conservatory tracks.",
    highlights: [
      "Performed solo classical works before [X]+ guests at Le Rythme Concert (2022–2023), directly strengthening vocal timing, emotional pacing, and live-stage composure for GALA'25.",
      "Sustained deliberate daily practice regimen cultivating deep emotional sensitivity and rigorous interpretative discipline.",
    ],
    availableMaterials: ["Concert Program", "Performance Recordings"],
    reflectionPending: true,
  },
];

export const leadershipActivities: LeadershipItem[] = [
  {
    id: "hoha",
    organization: "Humans of Hanoi - Amsterdam High School (HoHA)",
    role: "Head of Human Resources (Club & Humanoid Season 9; prev. HR & OC Member, Season 8)",
    period: "2024 - 2026",
    description:
      "Led recruitment screening [X]+ applicants and coordinated internal operations for a [X]-member student storytelling organization documenting Hanoi's urban identity and community voices.",
    highlights: [
      "Managed volunteer staffing and logistics across Humanoid Exhibition (2025, 2026), Humanoid Race Day (2026 - urban history exploration), and The Merry Express (2025, 2026), collectively engaging [X]+ visitors and participants.",
      "Established empathetic member onboarding and conflict-resolution frameworks supporting cross-functional creative teams.",
    ],
  },
  {
    id: "history-cohort",
    organization: "History Specialized Cohort, Hanoi - Amsterdam High School",
    role: "Vice Head",
    period: "Jun 2024 - Nov 2025",
    description:
      'Directed logistics, budget coordination, and creative planning for [X]+ History-specialized students (Grades 10–12) across Cohort Camp ("Past Connecting to Future") and Dance Festival ("Overcoming Oneself"), achieving [X]% student participation.',
    highlights: [
      'Spearheaded cohort identity initiatives uniting three grade generations of history students.',
      "Oversaw event budgeting, venue safety, and stage production schedules ensuring zero financial discrepancy.",
    ],
  },
  {
    id: "camp-blast",
    organization: "Camp Blast 2025: Sunny Land",
    role: "Youth Volunteer",
    period: "2025",
    description:
      "Completed 2+ months of curriculum training and directly supervised [X] children (ages [X–X]) throughout a 6-day multidisciplinary camp (Science, Emotion, Culture, Sports), facilitating daily workshops that built teamwork and social awareness.",
    highlights: [
      "Facilitated daily experiential workshops fostering collaborative empathy and emotional regulation.",
      "Designed inclusive group dynamics ensuring every child felt valued and engaged throughout intensive camp activities.",
    ],
  },
];

export const honorsAndAwards: HonorItem[] = [
  {
    title: "Third Prize, Hanoi Municipal Excellent Student Competition in History",
    organization: "Hanoi Department of Education and Training (High School Division)",
    year: "2026",
    rank: "City Third Prize",
  },
  {
    title: "Academic Excellence Award & Merit Scholarship (4 consecutive semesters)",
    organization: "Hanoi - Amsterdam High School for the Gifted",
    year: "2024 - 2026",
    rank: "Merit Scholar",
  },
  {
    title: "Salutatorian (Ranked 2nd Overall), History-Specialized Entrance Exam",
    organization: "Hanoi - Amsterdam High School for the Gifted",
    year: "2024",
    rank: "Rank 2 Overall",
  },
  {
    title: "Merit Scholarship for Excellent Students",
    organization: "Hanoi Department of Education and Training",
    year: "2024",
    rank: "Municipal Merit",
  },
  {
    title: "First Prize, Hanoi Municipal Excellent Student Competition in History",
    organization: "Hanoi Department of Education and Training (Lower Secondary Division)",
    year: "2024",
    rank: "City First Prize",
  },
  {
    title: "Silver Medal (2023) & Honorable Mention (2022), Le Rythme Piano Concert",
    organization: "Le Rythme Classical Music Showcase",
    year: "2022 - 2023",
    rank: "Silver Medal & Honorable Mention",
  },
];
