export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  description: string;
  fullDescription: string;
  deliverables: string[];
  coverImage: string;
  images: string[];
  featured: boolean;
  link?: string;
  stats?: { label: string; value: string }[];
  reflectionPending?: boolean;
}

export const projects: Project[] = [
  {
    id: "proj-1",
    slug: "high-school-help-kit",
    title: "High School Help Kit (HSHK)",
    client: "Student Educational Community",
    year: "2024 - Present",
    category: "Peer Education & Community",
    description: "Supporting Grade 9 candidates across Hanoi through high-stakes public and specialized admissions.",
    fullDescription: "High School Help Kit is a student-run educational community supporting Grade 9 candidates across Hanoi through high-stakes public and specialized high school admissions. As Head of Speakers Department (previously History Group Leader & Member), managed 14+ Facebook study groups with 70,000+ followers, organized Unboxing Day 2025 for 600 attendees, and delivered live exam-strategy sessions to 550+ students.",
    deliverables: ["Community Operations", "Exam Orientation", "Curriculum Curation", "Public Speaking"],
    coverImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop"
    ],
    featured: true,
    stats: [
      { label: "Community Followers", value: "70,000+" },
      { label: "Study Groups", value: "14+" },
      { label: "Unboxing Day Attendees", value: "600" },
      { label: "Direct Candidates Guided", value: "100+" }
    ]
  },
  {
    id: "proj-2",
    slug: "gala-25-hoi-uc-vo",
    title: "Nhạc kịch GALA'25: Hồi Ức Vỡ",
    client: "Hanoi - Amsterdam High School",
    year: "2025",
    category: "Stage Musical & Dramatic Arts",
    description: "Anchoring an original stage musical set in late 20th-century America as Lead Actress ('Clara').",
    fullDescription: "Portrayed Clara, a young woman confronting past trauma and lost memories, to explore themes of family, personal ideals, and emotional healing before [X]+ attendees. Conducted extensive socio-historical research on late 20th-century American society and trauma psychology across [X] months of intensive rehearsals.",
    deliverables: ["Lead Dramatic Acting", "Live Vocal Performance", "Socio-Historical Character Research"],
    coverImage: "https://images.unsplash.com/photo-1469488865564-c2de10f69f96?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1469488865564-c2de10f69f96?q=80&w=1200&auto=format&fit=crop"
    ],
    featured: true,
    reflectionPending: true,
    stats: [
      { label: "Role", value: 'Lead ("Clara")' },
      { label: "Venue", value: "Ams Stage" },
      { label: "Theme", value: "Psychological Healing" }
    ]
  },
  {
    id: "proj-3",
    slug: "advisor-x-advisee-2025",
    title: "Advisor x Advisee 2025",
    client: "Underprivileged Grade 9 Candidates",
    year: "2025",
    category: "Volunteer Tutoring",
    description: "Free History and Literature tutoring expanding organized exam preparation beyond paid centers.",
    fullDescription: "Provided free History and Literature tutoring to [X] underprivileged Grade 9 students preparing for Hanoi's competitive public and specialized high school entrance examinations. Authored structured lesson plans and instructional slide decks from scratch.",
    deliverables: ["Curriculum & Slides", "1-on-1 Academic Tutoring", "Exam Mentorship"],
    coverImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop"
    ],
    featured: true,
    reflectionPending: true,
    stats: [
      { label: "Subjects", value: "History & Lit" },
      { label: "Format", value: "1-on-1 Mentorship" },
      { label: "Curriculum", value: "Custom Built" }
    ]
  },
  {
    id: "proj-4",
    slug: "hanoi-cultural-exploration",
    title: "Hanoi Cultural Exploration Project",
    client: "Grade 12 Campaign",
    year: "2026",
    category: "Promotional Short Video",
    description: "Promotional short video connecting grassroots urban routines of Hanoi to youth identity.",
    fullDescription: "Researched and compiled [X] everyday cultural practices of Hanoi residents into a [X]-minute promotional short video for Grade 12, generating [X]+ views and connecting grassroots urban routines to youth identity.",
    deliverables: ["Historical Field Research", "Content Research & Co-Production", "Script & Video Concept"],
    coverImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop"
    ],
    featured: false
  },
  {
    id: "proj-5",
    slug: "historical-stage-reenactment",
    title: "Historical Stage Reenactment",
    client: "History Cohort Showcase",
    year: "2025",
    category: "School Cultural Competition",
    description: "Live historical reenactment intertwining Vietnamese heritage with maternal resilience.",
    fullDescription: "Co-developed narrative concept, staging, and physical props with [X] cohort members for a live historical reenactment intertwining Vietnamese heritage with maternal resilience, reaching [X]+ students and faculty.",
    deliverables: ["Script & Narrative Concept", "Props & Staging", "Production Coordination"],
    coverImage: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=1200&auto=format&fit=crop"
    ],
    featured: false
  },
  {
    id: "proj-6",
    slug: "classical-piano-performance",
    title: "Classical Piano Performance & Private Training",
    client: "Independent Classical Pianism",
    year: "2013 - Present",
    category: "Classical Music",
    description: "12+ years of individualized classical piano training and solo performances at Le Rythme Concert.",
    fullDescription: "Pursued 12+ years of individualized classical piano training since age four via private mentorship, cultivating advanced musicality and independent practice habits outside formal conservatory tracks. Performed solo classical works before [X]+ guests at Le Rythme Concert (2022–2023).",
    deliverables: ["Solo Repertoire Performance", "Interpretation & Timing", "12+ Years Deliberate Practice"],
    coverImage: "https://images.unsplash.com/photo-1520523839898-5071214041b3?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1520523839898-5071214041b3?q=80&w=1200&auto=format&fit=crop"
    ],
    featured: false,
    reflectionPending: true
  }
];
