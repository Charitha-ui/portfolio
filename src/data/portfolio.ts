export interface HeroBackdrop {
  id: string;
  label: string;
  swatch: string;
  image: string;
}

export interface JourneyStep {
  number: number;
  label: string;
  summary: string;
}

export interface CertificationLink {
  name: string;
  issuer: string;
  url: string;
}

export interface LeadershipPhoto {
  src: string;
  alt: string;
  caption: string;
  position?: string;
}

export const portfolioData = {
  name: 'Boora Charitha Sri',
  heroSummary:
    'Aspiring product manager and UI/UX designer. I turn user needs into clear requirements, focused MVPs and usable interfaces.',

  heroBackdrops: [
    { id: 'lavender', label: 'Lavender Dusk', swatch: '#6F637D', image: '/images/hero-1.jpg' },
    { id: 'graphite', label: 'Graphite', swatch: '#4B484B', image: '/images/hero-2.jpg' },
    { id: 'ivory', label: 'Warm Ivory', swatch: '#D6C7B6', image: '/images/hero-3.jpg' },
    { id: 'sage', label: 'Mineral Sage', swatch: '#9AA89C', image: '/images/hero-4.jpg' },
  ] as HeroBackdrop[],

  aboutParagraph:
    'Product-focused Computer Science (Artificial Intelligence) undergraduate with hands-on experience in product development, UI/UX design, and cross-functional collaboration through a UI/UX Design Internship at Mobizo. Skilled in product discovery, user research, requirements gathering, feature prioritization, MVP scoping, stakeholder management, and project execution. Demonstrated leadership by mentoring 300+ students through interactive design sessions and coordinating events and hackathons engaging 1,600+ participants. Adept at translating user needs into actionable solutions, managing workflows, and driving user-centric product improvements.',

  stats: [
    { value: 300, suffix: '+', label: 'Students Mentored', detail: 'Decode Design & workshops' },
    { value: 1600, suffix: '+', label: 'Participants Engaged', detail: 'Events & hackathons' },
    { value: 500, suffix: '+', label: 'Hackathon Builders', detail: 'SusHacks 2.0 (2×24h)' },
    { value: 100, suffix: '', label: 'LeetCode Days Badge', detail: '2026 daily streak' },
  ],

  experience: {
    role: 'UI/UX Design Intern',
    company: 'Mobizo',
    period: 'July to October 2026',
    image: '/images/mobizo.jpg',
    imageAlt: 'Mobizo design file in Figma',
    caption: 'Mobizo design file in Figma',
    highlights: [
      'Worked on logistics app and website experiences',
      'Improved shipment booking and partner onboarding workflows',
      'Translated requirements and stakeholder feedback into design improvements',
      'Participated in user testing',
      'Collaborated with cross-functional teams',
      'Designed website pages, company logo assets and promotional banners',
    ],
  },

  leadershipPhotos: [
    {
      src: '/images/event-1.jpg',
      alt: 'Charitha speaking at a podium',
      caption: 'Speaking at campus leadership session',
      position: 'center 25%',
    },
    {
      src: '/images/event-2.jpg',
      alt: 'Charitha presenting wireframing to students',
      caption: 'Presenting wireframing principles',
      position: '55% 40%',
    },
    {
      src: '/images/event-3.jpg',
      alt: 'Charitha speaking during a design session',
      caption: 'Interactive UI/UX design workshop',
      position: 'center 22%',
    },
  ] as LeadershipPhoto[],

  leadershipCards: [
    {
      id: 'sushacks',
      title: 'Lead Organizer',
      meta: 'SuperSus, SusHacks 2.0 · April 2026',
      items: [
        'Led two 24-hour hackathons with 500+ participants',
        'Worked with mentors, sponsors and organising teams',
        'Managed planning, resources, delegation and timelines',
        'Coordinated stakeholders, tracked deliverables and resolved challenges',
        'Created posters, banners and event creatives',
      ],
    },
    {
      id: 'algozenith',
      title: 'UI/UX Lead',
      meta: 'AlgoZenith, VIIT · September 2025 to May 2026',
      items: [
        'Mentored 100+ students through hands-on workshops',
        'Taught design principles, wireframing, prototyping and usability',
        'Ran collaborative design and peer-learning sessions',
        'Gave feedback on usability, hierarchy and navigation',
      ],
    },
    {
      id: 'achievements',
      title: 'Achievements',
      meta: 'Sessions, awards and practice',
      items: [
        'Led 300+ participants through Decode Design',
        'Awards in Google Study Jams by GDG',
        'LeetCode 100 Days Badge, 2026',
      ],
    },
  ],

  skills: [
    {
      id: 'product',
      title: 'Product management',
      description:
        'Product discovery, strategy, roadmapping, MVP scoping, feature prioritisation, requirements, user stories, acceptance criteria, go-to-market',
      tags: [
        'Product discovery',
        'Strategy',
        'Roadmapping',
        'MVP scoping',
        'Feature prioritisation',
        'Requirements',
        'User stories',
        'Acceptance criteria',
        'Go-to-market',
      ],
    },
    {
      id: 'project',
      title: 'Project management',
      description:
        'Planning, task coordination, stakeholder management, cross-functional collaboration, timelines, agile',
      tags: [
        'Planning',
        'Task coordination',
        'Stakeholder management',
        'Cross-functional collaboration',
        'Timelines',
        'Agile',
      ],
    },
    {
      id: 'research',
      title: 'Research and analytics',
      description:
        'User and market research, competitive analysis, A/B testing, product metrics, KPI tracking, data-driven decisions',
      tags: [
        'User research',
        'Market research',
        'Competitive analysis',
        'A/B testing',
        'Product metrics',
        'KPI tracking',
        'Data-driven decisions',
      ],
    },
    {
      id: 'uiux',
      title: 'UI/UX design',
      description:
        'User-centred design, wireframing, prototyping, user flows, usability testing',
      tags: [
        'User-centred design',
        'Wireframing',
        'Prototyping',
        'User flows',
        'Usability testing',
      ],
    },
    {
      id: 'tools',
      title: 'Tools & technologies',
      description: 'Figma, Canva, Notion, Python, LangChain, Streamlit',
      tags: ['Figma', 'Canva', 'Notion', 'Python', 'LangChain', 'Streamlit'],
    },
  ],

  education: {
    institution: "Vignan's Institute of Information Technology",
    degree: 'B.Tech, Computer Science and Engineering (AI)',
    period: '2023 to 2027',
    cgpa: '8.76/10',
  },

  certifications: [
    {
      name: 'AI Product Management',
      issuer: 'Certificate',
      url: 'https://drive.google.com/file/d/13Kwn7LxcxsEW9zsearxfFfeo3lCbFic0/view',
    },
    {
      name: 'Product Management Basics',
      issuer: 'Certificate',
      url: 'https://drive.google.com/file/d/1k-jMV9jfG5YLAYX_W4yfpJ_396FTSrLe/view',
    },
    {
      name: 'AWS Cloud Internship 2025',
      issuer: 'Certificate',
      url: 'https://drive.google.com/file/d/1YZDA41S_VTiYzZCYD7nnYshw0c6SklME/view',
    },
    {
      name: 'AI/ML Virtual Internship',
      issuer: 'Certificate',
      url: 'https://drive.google.com/file/d/1t40xOfKMyzlymml77dpXkM2Ju5SNwCxE/view',
    },
  ] as CertificationLink[],

  journey: [
    {
      number: 1,
      label: 'Discover',
      summary:
        'Researched users and compared Swiggy with Zomato to find four product opportunities.',
    },
    {
      number: 2,
      label: 'Define',
      summary:
        'Turned pain points into requirements, MVP scope, MoSCoW priorities and acceptance criteria.',
    },
    {
      number: 3,
      label: 'Design',
      summary:
        'Built user flows and Figma prototypes, and improved shipment booking and partner onboarding at Mobizo.',
    },
    {
      number: 4,
      label: 'Test',
      summary: 'Took part in user testing and refined flows with feedback from the team.',
    },
    {
      number: 5,
      label: 'Deliver',
      summary:
        'Built Visora and ResearchMind, and led two 24-hour hackathons from planning to execution.',
    },
  ] as JourneyStep[],

  showcaseProjects: [
    {
      slug: 'ai-food-recommendation-feature',
      index: '01',
      tabLabel: '01 Food recommendation',
      eyebrow: 'Product case study',
      title: 'AI Food Recommendation Feature',
      shortTitle: 'Food recommendation',
      subtitle: 'Figma, Google Forms, MoSCoW',
      image: '/images/food.jpg',
      alt: 'Food Recommendation product case study document',
      imagePosition: 'top',
      summary: 'Better food discovery and decisions, based on diet, budget and behaviour.',
      steps: ['Research', 'Competitor analysis', 'MoSCoW', 'Figma prototype'],
      caseDetails: {
        problem:
          'Finding food and deciding what to order on delivery apps can be better personalised.',
        solution: 'Recommendations based on dietary preferences, budget and user behaviour.',
        contribution:
          'Researched users, analysed Swiggy and Zomato, wrote requirements and acceptance criteria, scoped the MVP and prototyped the flows.',
        outcome:
          'Four product opportunities identified, with a prioritised MVP, success metrics and an interactive Figma prototype.',
      },
      isCaseStudy: true,
    },
    {
      slug: 'visora-ai-virtual-outfit-try-on',
      index: '02',
      tabLabel: '02 Visora',
      eyebrow: 'Technical project',
      title: 'Visora, AI virtual try-on',
      shortTitle: 'Visora',
      subtitle: 'Emergent, VS Code',
      image: '/images/visora.jpg',
      alt: 'Visora, AI virtual try-on preview',
      imagePosition: 'center',
      summary: 'See an outfit on your own photo before buying it.',
      steps: ['Upload photo', 'Pick outfit', 'AI try-on'],
      bullets: [
        'AI virtual try-on to see outfits on your own photo',
        'Designed image upload, outfit selection and visualisation flows',
        'Built and refined with Emergent and VS Code',
        'Exploring personalised recommendations and more outfit categories',
      ],
      isCaseStudy: false,
    },
    {
      slug: 'researchmind-multi-agent-ai',
      index: '03',
      tabLabel: '03 ResearchMind',
      eyebrow: 'Technical project',
      title: 'ResearchMind',
      shortTitle: 'ResearchMind',
      subtitle: 'Python, LangChain, Mistral AI, Streamlit',
      image: '/images/research.jpg',
      alt: 'ResearchMind preview',
      imagePosition: 'top',
      summary: 'Agents that search, read, write and critique a research report.',
      steps: ['Search', 'Read', 'Write', 'Critique'],
      bullets: [
        'Multi-agent workflow for retrieval, extraction, reporting and evaluation',
        'Mistral AI orchestrated through LangChain',
        'Streamlit interface with real-time progress tracking',
      ],
      liveUrl: 'https://multi-agent-system-buid2otuts97atfvtxj765.streamlit.app/',
      isCaseStudy: false,
    },
  ],
};
