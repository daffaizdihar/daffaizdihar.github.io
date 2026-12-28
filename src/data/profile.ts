export type WorkCategory = 'business-finance' | 'product-pm' | 'data-ai' | 'engineering';

export interface SkillPillar {
  title: string;
  skills: string[];
}

export interface EducationEntry {
  institution: string;
  faculty?: string;
  program: string;
  period: string;
  standingNote: string;
  highlights: string[];
}

export interface HomeExperienceHighlight {
  role: string;
  organization: string;
  period: string;
  detail: string;
  href?: string;
}

export interface TimelineEntry {
  role: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Learning Program' | 'Organization' | 'Leadership Program' | 'Volunteering';
  summary: string;
  caseStudyHref?: string;
}

export interface HonorEntry {
  award: string;
  event: string;
  organizer: string;
  year: string;
  note?: string;
}

export interface CredentialGroup {
  category: string;
  items: Array<{
    title: string;
    issuer: string;
    period: string;
    status?: string;
  }>;
}

export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  tagline: string;
  location: string;
  heroSummary: string;
  aboutBio: string[];
  education: {
    institution: string;
    faculty: string;
    program: string;
    period: string;
    gpaNote: string;
    focusAreas: string[];
  };
  educationHistory: EducationEntry[];
  homeExperienceHighlights: HomeExperienceHighlight[];
  experienceTimeline: TimelineEntry[];
  honors: HonorEntry[];
  credentialGroups: CredentialGroup[];
  languages: Array<{ language: string; proficiency: string }>;
  links: {
    github: string;
    linkedin: string;
    email: string;
  };
  skillPillars: SkillPillar[];
}

export const CATEGORY_LABELS: Record<WorkCategory, string> = {
  'business-finance': 'Business & Finance',
  'product-pm': 'Product & PM',
  'data-ai': 'Data & AI',
  engineering: 'Engineering',
};

export const profile: ProfileData = {
  name: 'Muhammad Daffa Izdihar',
  shortName: 'Daffa',
  monogram: 'DI',
  tagline: 'Bridging Technology, Business & Execution',
  location: 'Yogyakarta, Indonesia',
  heroSummary:
    'Applied undergraduate (D4) in Internet Engineering Technology at Universitas Gadjah Mada working across business and financial analysis, product and project delivery, data operations, and software systems.',
  aboutBio: [
    'I am an applied undergraduate in Internet Engineering Technology at Universitas Gadjah Mada (Batch 2025) building a T-shaped profile across software systems, operational data workflows, business and financial analysis, and structured project delivery.',
    'My work spans institutional statistical operations during a six-week rotation at BPS Kota Balikpapan, financial modeling and cross-functional leadership in national business case competitions, collaborative NLP prototyping, structured product management case training, and modular Python software development.',
  ],
  education: {
    institution: 'Universitas Gadjah Mada (UGM)',
    faculty: 'Vocational College (Sekolah Vokasi)',
    program: 'Applied Undergraduate (D4) in Internet Engineering Technology',
    period: 'August 2025 – Present (Batch 2025)',
    gpaNote: 'GPA 3.90 / 4.00 (provisional transcript: 40 graded credits / 60 registered credits)',
    focusAreas: [
      'Networking & Cloud',
      'Cybersecurity',
      'IoT & Telecommunications',
      'Technopreneurship',
    ],
  },
  educationHistory: [
    {
      institution: 'Universitas Gadjah Mada (UGM)',
      faculty: 'Vocational College (Sekolah Vokasi)',
      program: 'Applied Undergraduate (D4) in Internet Engineering Technology',
      period: 'August 2025 – Present (Batch 2025)',
      standingNote:
        'GPA 3.90 / 4.00 (provisional transcript, Semester Gasal 2026–2027: 40 graded credits / 60 registered credits)',
      highlights: [
        'Computer Programming',
        'Database Systems',
        'Probability & Statistics',
        'Computer Networks',
        'Telecommunications Engineering',
        'Network Design',
        'Occupational Health & Safety (K3)',
      ],
    },
    {
      institution: 'SMA Negeri 1 Kota Balikpapan',
      program: 'Senior High School',
      period: 'July 2022 – May 2025',
      standingNote: 'Final Average Grade: 94.71 / 100',
      highlights: [
        'Advanced Mathematics',
        'Informatics',
        'Economics',
        'Sociology',
        'Entrepreneurship',
      ],
    },
  ],
  homeExperienceHighlights: [
    {
      role: 'Technical & Data Operations Intern',
      organization: 'BPS Kota Balikpapan',
      period: 'Jun – Aug 2026',
      detail: '6-week rotation across IT Desk, Functional Statistics, and Economic Census field ops.',
      href: '/work/bps-kota-balikpapan/',
    },
    {
      role: '1st Place Overall · Team Leader',
      organization: 'GAMAEXPO 2026 Business Case Competition (SEMA UGM)',
      period: 'Oct – Dec 2026',
      detail: 'Led Eboni Watch FY2027 financial modeling and BNI Final Stage delivery governance.',
      href: '/work/gamaexpo-2026/',
    },
    {
      role: 'Product Management Path Participant',
      organization: 'Academya Arkavidia 11.0 (HMIF ITB)',
      period: 'Dec 2026 – Jan 2027',
      detail: 'Ongoing 9-week PM learning track; co-authored IdeaBox Telkom Milestone 1 PRD & roadmap.',
      href: '/work/ideabox-telkom/',
    },
    {
      role: 'Delegate (Coaching Group 1)',
      organization: 'AIESEC Future Leaders — AIESEC in UGM',
      period: 'Oct – Dec 2025',
      detail: 'Co-developed a conceptual social venture BMC & GTM strategy pitched in English.',
    },
  ],
  experienceTimeline: [
    {
      role: 'Technical & Data Operations Intern (Student Midyear Internship)',
      organization: 'Badan Pusat Statistik (BPS) Kota Balikpapan',
      period: 'Jun 28 – Aug 8, 2026 (6 Weeks)',
      type: 'Internship',
      summary:
        'Rotated across IT Desk, Functional Statistics, and Public Service & Field Operations: formatted KCDA 2026 tables for 6 subdistricts in Adobe InDesign, designed 3 published public infographics, cleaned FASIH/CAWI survey datasets, updated QGIS spatial layers, and supported Sensus Ekonomi 2026 fieldwork across 3 zones.',
      caseStudyHref: '/work/bps-kota-balikpapan/',
    },
    {
      role: 'Product Management Path Participant (Group 2)',
      organization: 'Academya Arkavidia 11.0 — HMIF ITB',
      period: 'Dec 2026 – Jan 2027 (Ongoing)',
      type: 'Learning Program',
      summary:
        'Structured 9-week Product Management learning bootcamp and simulated case program (not professional PM employment). Collaborated in Group 2 on Milestone 1 PRD, prioritization matrix, and MVP roadmap for the IdeaBox Telkom innovation measurement case.',
      caseStudyHref: '/work/ideabox-telkom/',
    },
    {
      role: 'Pre-Event Sponsorship Division Staff',
      organization: 'Young On Top (YOT) — YOTRun Yogyakarta 2027 (Batch 2)',
      period: 'Sep – Oct 2026',
      type: 'Organization',
      summary:
        'Conducted B2B corporate prospect research and multi-channel outreach to 11+ national FMCG prospects using team outreach guidelines and tracking matrices. Activity concluded during pre-event preparation following event cancellation, with no sponsorship deals closed.',
    },
    {
      role: 'Member / Mentee — Cybersecurity Division',
      organization: 'Networking Club (NetClub) — DTEDI, Sekolah Vokasi UGM',
      period: 'Sep 2025 – Feb 2026',
      type: 'Organization',
      summary:
        'Participated as a division member and mentee (non-officer role) in structured mentoring sessions covering cybersecurity fundamentals, OWASP Top 10 concepts, and Capture The Flag (CTF) exercises.',
    },
    {
      role: 'Delegate (Coaching Group 1, Winter Peak 2025)',
      organization: 'AIESEC Future Leaders (AFL) — AIESEC in UGM',
      period: 'Oct – Dec 2025',
      type: 'Leadership Program',
      summary:
        'Collaborated within Coaching Group 1 to design a conceptual social venture proposal featuring a Business Model Canvas and Go-To-Market strategy, pitching and defending the concept in English before evaluator panelists (program proposal, not a launched business).',
    },
    {
      role: 'Student & Community Volunteer',
      organization: 'PIONIR Gadjah Mada Action Plan & Sankara Indonesia',
      period: 'Aug 2025 & Oct 2026',
      type: 'Volunteering',
      summary:
        'Supported logistics, equipment flow, and site supervision for the "Petualangan Sensori Bersama Donat" sensory education session in Ngentak, Sleman (Aug 2025), and served in the Program Division facilitating children\'s activities during Sankara Indonesia\'s Yogyakarta Menyapa #10 workshop (Oct 2026).',
    },
  ],
  honors: [
    {
      award: '1st Place (Overall Competition)',
      event: 'GAMAEXPO 2026 Business Case Competition',
      organizer: 'SEMA Universitas Gadjah Mada',
      year: 'Dec 2026',
      note: 'Overall award across Eboni Watch (Preliminary/Semifinal) and PT Bank Negara Indonesia (Final Stage).',
    },
    {
      award: 'National Semifinalist (Stage 2 Qualifier)',
      event: 'Industry Case Competition (ICC)',
      organizer: 'IEEE Student Branch Universitas Brawijaya',
      year: '2026',
      note: 'Team Leader & Lead Case Analyst for conceptual SCNET Scope 3 supply-chain decarbonization case.',
    },
    {
      award: '1st Place (City) & 4th Place / Finalist (Provincial)',
      event: 'National Science Olympiad (OSN-K & OSN-P) — Informatics',
      organizer: 'Puspresnas Kemendikbudristek (Balikpapan / East Kalimantan)',
      year: '2024',
    },
    {
      award: 'Top 2% Nationally (97.93rd Percentile)',
      event: 'Bebras Challenge Indonesia',
      organizer: 'National Bebras Organization & TOKI',
      year: '2024',
    },
    {
      award: '3rd Place (Team Category)',
      event: 'MASCOT Calculus & Combinatorics Competition',
      organizer: 'Universitas Mulawarman',
      year: '2024',
    },
    {
      award: 'Finalist (NPLC) & Semifinalist (ELECTRA)',
      event: 'National Programming, Logic & Engineering Competitions',
      organizer: 'Universitas Ciputra (NPLC) & Institut Teknologi Sepuluh Nopember (ELECTRA)',
      year: '2025',
    },
  ],
  credentialGroups: [
    {
      category: 'Program Assessments',
      items: [
        {
          title: 'Google Gemini Certified Student',
          issuer: 'Google',
          period: 'Sep 2026',
          status: 'Completed',
        },
      ],
    },
    {
      category: 'Bootcamps & Structured Programs',
      items: [
        {
          title: 'Academya Arkavidia 11.0 — Product Management Path',
          issuer: 'HMIF Institut Teknologi Bandung (ITB)',
          period: 'Dec 2026 – Jan 2027',
          status: 'In Progress (9-Week Program)',
        },
        {
          title: 'Data Analyst Bootcamp',
          issuer: 'Harisenin.com',
          period: 'Jul – Sep 2026',
          status: 'Completed',
        },
        {
          title: 'AI Class ASEAN',
          issuer: 'ASEAN Foundation',
          period: 'Dec 2025',
          status: 'Completed',
        },
      ],
    },
    {
      category: 'Vocational Training (Financial Analyst Series)',
      items: [
        {
          title: 'Financial Reporting & Analysis',
          issuer: 'SkillAcademy',
          period: 'Oct 2026',
          status: 'Completed',
        },
        {
          title: 'Quantitative Methods',
          issuer: 'SkillAcademy',
          period: 'Jun 2026',
          status: 'Completed',
        },
        {
          title: 'Financial Modeling in Excel',
          issuer: 'SkillAcademy',
          period: 'May 2026',
          status: 'Completed',
        },
      ],
    },
    {
      category: 'Course Completions (Cisco Networking Academy)',
      items: [
        {
          title: 'English for IT 2',
          issuer: 'Cisco Networking Academy',
          period: 'Jun 2026',
          status: 'Completed',
        },
        {
          title: 'Cybersecurity Essentials & Introduction to Cybersecurity',
          issuer: 'Cisco Networking Academy',
          period: 'Nov 2025',
          status: 'Completed',
        },
        {
          title: 'Python Essentials 1 & 2',
          issuer: 'Cisco Networking Academy',
          period: 'Sep – Oct 2025',
          status: 'Completed',
        },
        {
          title: 'Digital Awareness',
          issuer: 'Cisco Networking Academy',
          period: 'Oct 2025',
          status: 'Completed',
        },
      ],
    },
  ],
  languages: [
    { language: 'Indonesian', proficiency: 'Native' },
    {
      language: 'English',
      proficiency: 'Working Proficiency (English business pitching & Cisco NetAcad English for IT 2)',
    },
  ],
  links: {
    github: 'https://github.com/daffaizdihar',
    linkedin: 'https://www.linkedin.com/in/daffaizdihar/',
    email: 'muhammaddaffaizdihar@mail.ugm.ac.id',
  },
  // Curated 18 functional hard skills from Master Record Section 8.1
  skillPillars: [
    {
      title: 'Data & Analytics',
      skills: [
        'Data Analytics',
        'Statistical Data Analysis',
        'SQL',
        'Data Visualization',
        'Machine Learning',
      ],
    },
    {
      title: 'Business & Financial',
      skills: [
        'Financial Analysis',
        'Financial Modeling',
        'Business Analysis',
        'Risk Management',
        'Microsoft Excel',
      ],
    },
    {
      title: 'Product & Project Delivery',
      skills: ['Project Management', 'Technical Documentation', 'Root Cause Analysis'],
    },
    {
      title: 'Software & Systems',
      skills: [
        'Python (Programming Language)',
        'Software Development',
        'Object-Oriented Programming (OOP)',
        'Linux',
        'Cybersecurity',
      ],
    },
  ],
};
