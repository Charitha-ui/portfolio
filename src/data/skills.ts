export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accentNote: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'product-management',
    title: 'Product Management',
    subtitle: 'Framing problems, scoping MVPs, and driving cross-functional delivery.',
    accentNote: 'Primary Focus',
    items: [
      'Product Discovery',
      'Product Strategy',
      'MVP Scoping',
      'Feature Prioritization',
      'PRDs',
      'User Stories',
      'Acceptance Criteria',
      'Product Roadmapping',
      'Success Metrics',
      'OKR Tracking',
      'Go-to-Market Strategy',
      'Product Lifecycle Management',
    ],
  },
  {
    id: 'research-analytics',
    title: 'Research & Analytics',
    subtitle: 'Grounding product decisions in user behavior, context, and evidence.',
    accentNote: 'Discovery & Evidence',
    items: [
      'User Research',
      'Market Research',
      'Competitor Analysis',
      'User Journey Mapping',
      'Usability Testing',
      'KPI Tracking',
      'A/B Testing',
      'Customer Feedback Analysis',
      'Data-driven Decision Making',
    ],
  },
  {
    id: 'program-execution',
    title: 'Program & Project Execution',
    subtitle: 'Keeping teams, stakeholders, dependencies, and timelines aligned.',
    accentNote: 'Operations',
    items: [
      'Stakeholder Management',
      'Cross-functional Collaboration',
      'Project Planning',
      'Agile Methodologies',
      'Sprint Planning',
      'Timeline Management',
      'Dependency & Risk Management',
      'Process Improvement',
    ],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    subtitle: 'Translating product requirements into calm, intuitive interfaces.',
    accentNote: 'Craft & Usability',
    items: [
      'Figma',
      'Wireframing',
      'Prototyping',
      'Interaction Design',
      'User Flows',
      'User-Centered Design',
      'Responsive Design',
    ],
  },
  {
    id: 'technology',
    title: 'Technology',
    subtitle: 'Technical fluency for collaborating seamlessly with engineering teams.',
    accentNote: 'AI & Web Fluency',
    items: [
      'Python',
      'HTML',
      'CSS',
      'JavaScript',
      'React.js',
      'SQL',
      'REST APIs',
      'LangChain',
      'Streamlit',
      'SDLC',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Daily stack across discovery, planning, design, and shipping.',
    accentNote: 'Workflow Stack',
    items: [
      'Figma',
      'Notion',
      'Canva',
      'Jira',
      'Linear',
      'GitHub',
      'VS Code',
      'Google Sheets',
      'Google Docs',
      'Slack',
    ],
  },
];
