export interface ImpactStat {
  value: number;
  suffix: string;
  label: string;
  detail: string;
  displayText?: string;
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  year: string;
  category: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export const profileData = {
  greeting: "Hi, I'm Charitha Sri.",
  headlineStart: 'I turn user problems into',
  headlineItalic: 'meaningful',
  headlineEnd: 'product experiences.',
  supportingDescription:
    'Product-minded problem solver with a passion for understanding users, shaping ideas, and building intuitive digital experiences. Exploring the intersection of Product Management, Technology, and Design.',
  identityLabels: ['Product Management', 'UI/UX Design'],

  aboutParagraphs: [
    "I'm a Computer Science and Artificial Intelligence undergraduate who enjoys connecting user needs, business goals, and technology.",
    "My experience spans product development, user research, UI/UX design, and coordinating teams to bring ideas to life. From improving logistics workflows to exploring AI-powered products, I enjoy understanding the 'why' behind every feature and turning problems into practical solutions.",
  ],

  education: {
    institution: "Vignan's Institute of Information Technology (VIIT)",
    location: 'Visakhapatnam, Andhra Pradesh',
    degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
    period: '2023 – 2027',
    cgpa: '8.76 / 10',
  },

  impactStats: [
    {
      value: 300,
      suffix: '+',
      label: 'Students Mentored',
      detail: 'Interactive UI/UX workshops & Decode Design session',
    },
    {
      value: 1600,
      suffix: '+',
      label: 'Event Participants Engaged',
      detail: 'Events & hackathons coordinated end-to-end',
    },
    {
      value: 500,
      suffix: '+',
      label: 'Hackathon Participants',
      detail: 'Two 24-hour editions at SusHacks 2.0',
    },
    {
      value: 0,
      suffix: '',
      displayText: 'PM + UX',
      label: 'Product & UI/UX Experience',
      detail: 'Internship, AI builds, & user-centered case studies',
    },
  ] as ImpactStat[],

  pmCapabilities: [
    'Product Discovery',
    'User Research',
    'Product Strategy',
    'Requirements Gathering',
    'MVP Scoping',
    'Feature Prioritization',
    'Product Roadmapping',
    'User Stories & Acceptance Criteria',
    'Product Metrics & KPI Tracking',
    'Stakeholder Management',
    'Cross-functional Collaboration',
    'Product Execution',
  ],

  achievements: [
    {
      id: 'decode-design',
      metric: '300+',
      title: 'Led "Decode Design" Interactive Session',
      description:
        'Mentored 300+ students through practical design principles, live demonstrations, and hands-on UI/UX exercises.',
      year: '2025–2026',
      category: 'Mentorship',
    },
    {
      id: 'events-engaged',
      metric: '1,600+',
      title: 'Participants Engaged Across Events',
      description:
        'Organized student workshops, community initiatives, and hackathons bringing together cross-functional teams.',
      year: '2025–2026',
      category: 'Leadership',
    },
    {
      id: 'sushacks',
      metric: '500+',
      title: 'Led SusHacks 2.0 Operations',
      description:
        'Coordinated two 24-hour hackathons with sponsors, mentors, timelines, deliverables, and organizing teams.',
      year: 'April 2026',
      category: 'Execution',
    },
    {
      id: 'leetcode',
      metric: '100 Days',
      title: 'LeetCode 100 Days Badge — 2026',
      description:
        'Earned for consistent daily problem-solving and analytical coding practice.',
      year: '2026',
      category: 'Consistency',
    },
    {
      id: 'gdg-study-jams',
      metric: 'Awarded',
      title: 'Google Study Jams — GDG',
      description:
        'Received awards and prizes for active participation and performance in Google Developer Groups Study Jams.',
      year: 'GDG',
      category: 'Recognition',
    },
  ] as AchievementItem[],

  certifications: [
    { name: 'AI Product Management', issuer: 'Simplilearn' },
    { name: 'Product Management Basics', issuer: 'Simplilearn' },
    { name: 'AWS Cloud Internship 2025', issuer: 'Cloud Program' },
    { name: 'AI/ML Virtual Internship', issuer: 'AI/ML Program' },
  ] as CertificationItem[],
};
