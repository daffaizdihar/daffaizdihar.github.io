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

export interface DetailedEntry {
  role: string;
  organization: string;
  period: string;
  location?: string;
  tag: string;
  bullets: string[];
  note?: string;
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
  experienceWork: DetailedEntry[];
  experiencePrograms: DetailedEntry[];
  organizations: DetailedEntry[];
  volunteering: DetailedEntry[];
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
    'My record is organized into three clear tracks: practical work and program experience, six documented projects and analytical case studies, and student organizations alongside community volunteering.',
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
  experienceWork: [
    {
      role: 'Technical & Data Operations Intern (Student Midyear Internship)',
      organization: 'Badan Pusat Statistik (BPS) Kota Balikpapan',
      period: 'Jun 28 – Aug 8, 2026 (6 Weeks · 3-Division Rotation)',
      location: 'Balikpapan, East Kalimantan',
      tag: 'Work · Internship',
      bullets: [
        'Executed statistical data entry, verification, cleaning, and descriptive analysis across FASIH, CAWI, Google Forms, Microsoft Excel, and Google Sheets.',
        'Formatted official KCDA 2026 publication tables for 6 Balikpapan subdistricts in Adobe InDesign, designed 3 published public infographics and Desa Cantik banners in Canva, and prepared July BRS Export–Import slide materials.',
        'Updated regional spatial layers in QGIS, supported office IT hardware maintenance and Ethernet LAN crimping, assisted citizen requests at the PST service desk, and joined Sensus Ekonomi 2026 field surveys across 3 commercial and industrial zones.',
        'Compiled and edited the Desa Cantik (Cinta Statistik) program report in Google Docs and Microsoft Word.',
      ],
      note: 'Observational boundary: studied existing web-scraping scripts and regional data-access application architecture during the IT Desk rotation (observational exposure only, not independent backend development). Internal BPS visuals are withheld per institutional IP policy.',
      caseStudyHref: '/work/bps-kota-balikpapan/',
    },
  ],
  experiencePrograms: [
    {
      role: 'Product Management Path Participant (Group 2 / Kelompok 2)',
      organization: 'Academya Arkavidia 11.0 — HMIF Institut Teknologi Bandung (ITB)',
      period: 'Dec 2026 – Jan 2027 (Ongoing · 9-Week Bootcamp)',
      tag: 'Program · Bootcamp',
      bullets: [
        'Completing structured mentoring and applied assignments in product thinking, user-centered problem solving, user stories, acceptance criteria, prioritization, roadmapping, and stakeholder communication.',
        'Collaborated in Group 2 on Milestone 1 of the IdeaBox Telkom case prompt, delivering a conceptual PRD, priority matrix, MVP roadmap, and presentation deck focused on post-implementation impact measurement.',
        'Practiced structured product case analysis including problem framing, hypothesis testing, P0/P1 scoping, and north-star/guardrail metric design.',
      ],
      note: 'Structured learning program and simulated case exercise—not professional Product Manager employment or a live Telkom production launch.',
      caseStudyHref: '/work/ideabox-telkom/',
    },
    {
      role: 'Delegate (Coaching Group 1 · Winter Peak 2025)',
      organization: 'AIESEC Future Leaders (AFL) — AIESEC in UGM',
      period: 'Oct – Dec 2025',
      tag: 'Program · Leadership',
      bullets: [
        'Collaborated inside Coaching Group 1 to formulate a conceptual Social Venture proposal incorporating a Business Model Canvas (BMC), Go-To-Market (GTM) strategy, and sustainability impact framing.',
        'Delivered and defended the business pitch in English before a panel of evaluator judges, articulating commercial logic and social impact.',
        'Participated in capacity-building sessions covering Leadership Development, Public Speaking, Business Model Canvas, Entrepreneurship & Business Development, and Artificial Intelligence.',
      ],
      note: 'The Social Venture was a program proposal and coaching-group exercise, not a launched operating business.',
    },
  ],
  organizations: [
    {
      role: 'Member / Mentee — Cybersecurity Division',
      organization: 'Networking Club (NetClub) — DTEDI, Sekolah Vokasi UGM',
      period: 'Sep 2025 – Feb 2026',
      tag: 'Organization · Member/Mentee',
      bullets: [
        'Participated in structured division mentoring focused on foundational cybersecurity concepts, OWASP Top 10 vulnerability awareness, and Capture The Flag (CTF) problem solving.',
      ],
      note: 'Member / mentee participation scope (non-officer, non-staff role).',
    },
    {
      role: 'Core Team Member / OSN Informatics Candidate',
      organization: 'Informatics Olympiad Club — SMA Negeri 1 Kota Balikpapan',
      period: 'Jan – Dec 2024',
      tag: 'Organization · Core Team',
      bullets: [
        'Trained intensively in algorithmic problem solving and competitive programming covering core data structures (Array, Stack, Queue, Tree, Graph) and algorithms (Greedy, Dynamic Programming, Search/Sort).',
        'Represented the school in National Science Olympiad (OSN) Informatics selections, achieving 1st Place at city level (OSN-K Balikpapan) and 4th Place / Finalist at provincial level (OSN-P East Kalimantan).',
      ],
    },
    {
      role: 'Active Member',
      organization: 'School Mathematics Club (SMANSA Math Club) — SMA Negeri 1 Kota Balikpapan',
      period: 'Jul 2022 – Dec 2023',
      tag: 'Organization · Member',
      bullets: [
        'Attended routine coaching in advanced mathematics spanning calculus, algebra, and combinatorics.',
        'Completed weekly quantitative problem-solving modules and participated in inter-student mathematics competitions.',
      ],
    },
  ],
  volunteering: [
    {
      role: 'Community Volunteer (Program Division)',
      organization: 'Sankara Indonesia — Yogyakarta Menyapa #10',
      period: 'Oct 2026',
      location: 'Sleman, Yogyakarta',
      tag: 'Volunteer · Children',
      bullets: [
        'Supported activity-flow design, technical facilitation, and participant mentoring for children during the Tie Dye Party creative workshop.',
      ],
    },
    {
      role: 'Student Volunteer (Logistics & Security)',
      organization: 'PIONIR Gadjah Mada Action Plan',
      period: 'Aug 2025',
      location: 'Ngentak, Sleman, Yogyakarta',
      tag: 'Volunteer · Education',
      bullets: [
        'Managed operational logistics readiness, equipment distribution flow, and venue safety supervision for the "Petualangan Sensori Bersama Donat" children\'s sensory education session.',
      ],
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
