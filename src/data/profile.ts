export type WorkCategory = 'business-finance' | 'product-pm' | 'data-ai' | 'engineering';

export interface SkillPillar {
  title: string;
  skills: string[];
}

export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  tagline: string;
  location: string;
  heroSummary: string;
  education: {
    institution: string;
    faculty: string;
    program: string;
    period: string;
    gpaNote: string;
    focusAreas: string[];
  };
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
    'Applied undergraduate (D4) in Internet Engineering Technology at Universitas Gadjah Mada working at the intersection of software systems, business analysis, product and project delivery, and data/financial analytics. Every case study transparently distinguishes individual ownership from team collaboration, measured outcomes from modeled projections, and implemented systems from conceptual proposals.',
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
  links: {
    github: 'https://github.com/daffaizdihar',
    linkedin: 'https://www.linkedin.com/in/daffa-izdihar-1185a2205/',
    email: 'muhammaddaffaizdihar@mail.ugm.ac.id',
  },
  // Curated 18 functional hard skills from Master Record Section 8.1 (no self-rated percentages)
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
