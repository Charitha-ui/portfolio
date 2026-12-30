export interface MoSCoWItem {
  tier: 'Must Have' | 'Should Have' | 'Could Have' | "Won't Have (MVP)";
  items: string[];
  rationale: string;
}

export interface ProcessStage {
  phase: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  role: string;
  tools: string[];
  coverImage: string;
  coverAlt: string;
  visualVariant?: 'researchmind';
  cardSummary: string;
  highlights: string[];
  problemStatement: string;
  targetUsers: {
    group: string;
    context: string;
  }[];
  userPainPoints: string[];
  researchInsights: {
    title: string;
    detail: string;
  }[];
  productApproach: string[];
  featurePrioritization: {
    framework: string;
    note: string;
    moscow?: MoSCoWItem[];
    stages?: { label: string; scope: string; focus: string }[];
  };
  solution: {
    overview: string;
    capabilities: { title: string; detail: string }[];
  };
  processTimeline: ProcessStage[];
  successMetrics: {
    metric: string;
    purpose: string;
  }[];
  risksAndMitigations?: { risk: string; mitigation: string }[];
  keyLearnings: string[];
  futureImprovements: string[];
  diagramType: 'food' | 'visora' | 'researchmind';
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-food-recommendation-feature',
    index: '01',
    title: 'AI Food Recommendation Feature',
    shortTitle: 'AI Food Recommendation',
    category: 'Product Case Study',
    role: 'Product Management & UX Design',
    tools: ['Figma', 'Google Forms', 'MoSCoW'],
    coverImage: '/images/food.jpg',
    coverAlt: 'Food Recommendation product case study document',
    cardSummary:
      'Explored opportunities to improve food discovery and personalization through user research and competitive analysis of Swiggy and Zomato.',
    highlights: [
      'User research and competitor analysis of Swiggy and Zomato.',
      'Identified four product opportunities for food discovery and personalization.',
      'Defined user pain points, product requirements, user stories, and acceptance criteria.',
      'MVP scoping and MoSCoW prioritization with flows, prototypes, and success metrics.',
    ],
    problemStatement:
      'Food delivery users frequently spend excessive effort scrolling through large, generic restaurant catalogs without clear decision support tied to their immediate dietary preferences, budget constraints, or past behavior. The goal was to explore how structured personalization can simplify food discovery and reduce decision fatigue without overcomplicating the ordering flow.',
    targetUsers: [
      {
        group: 'Everyday Busy Diners',
        context:
          'Students and working professionals who want fast, reliable meal choices that fit their usual taste and budget.',
      },
      {
        group: 'Preference-Conscious Users',
        context:
          'Users navigating dietary restrictions or specific price ceilings who struggle with repetitive manual filtering.',
      },
      {
        group: 'Indecisive Explorers',
        context:
          'Diners open to trying new restaurants but overwhelmed by long undifferentiated lists and promo-heavy feeds.',
      },
    ],
    userPainPoints: [
      'Decision fatigue caused by browsing extensive menus and competing promotional cards before choosing a meal.',
      'Re-applying dietary and budget filters manually across sessions instead of receiving context-aware defaults.',
      'Lack of transparent reasoning behind why a dish or restaurant appears at the top of discovery feeds.',
      'Friction when shifting between quick reordering of comfort meals and discovering genuinely new options.',
    ],
    researchInsights: [
      {
        title: 'User Survey via Google Forms',
        detail:
          'Gathered qualitative patterns around how users decide what to order, the role of price limits and dietary preferences, and moments where browsing stalls.',
      },
      {
        title: 'Competitive Analysis: Swiggy & Zomato',
        detail:
          'Mapped discovery flows, search filters, promotional placement, and personalization cues across both platforms to spot unmet user needs.',
      },
      {
        title: 'Four Product Opportunities Identified',
        detail:
          'Synthesized findings into four focused opportunities: preference-aware ranking, budget-first meal discovery, intent-based quick prompts, and clearer recommendation explanations.',
      },
    ],
    productApproach: [
      'Framed the problem statement, target user segments, and core jobs-to-be-done before proposing AI capabilities.',
      'Translated qualitative pain points into structured product requirements (PRDs), user stories, and testable acceptance criteria.',
      'Scoped a lean MVP focused on high-confidence discovery friction rather than rebuilding the full ordering funnel.',
      'Paired interactive Figma prototypes with a usability testing plan and clearly defined product risks before rollout consideration.',
    ],
    featurePrioritization: {
      framework: 'MoSCoW Prioritization Framework',
      note: 'Prioritized candidate capabilities to protect MVP clarity, speed of validation, and user trust.',
      moscow: [
        {
          tier: 'Must Have',
          items: [
            'Dietary preference & budget inputs',
            'Context-aware personalized meal suggestions',
            'Clear match cues explaining each recommendation',
          ],
          rationale: 'Directly addresses core discovery friction with minimal onboarding overhead.',
        },
        {
          tier: 'Should Have',
          items: [
            'Behavior-informed re-ranking across sessions',
            'Quick intent toggles (quick bite, budget meal, try something new)',
          ],
          rationale: 'Strengthens repeat relevance once the core recommendation card validates well.',
        },
        {
          tier: 'Could Have',
          items: [
            'Conversational meal prompt refinement',
            'Group dining preference blending',
          ],
          rationale: 'Valuable enhancements that expand versatility after baseline adoption.',
        },
        {
          tier: "Won't Have (MVP)",
          items: [
            'Full multi-platform price comparison engine',
            'Automated checkout or scheduled recurring meals',
          ],
          rationale: 'Out of scope for validating whether personalized discovery improves selection.',
        },
      ],
    },
    solution: {
      overview:
        'A focused AI-assisted discovery layer integrated naturally into the food-ordering flow—combining lightweight preference signals, budget boundaries, and behavioral cues into concise, scannable meal suggestions.',
      capabilities: [
        {
          title: 'Structured Preference Capture',
          detail:
            'Lightweight toggles for dietary rules and budget ranges eliminate repetitive filtering.',
        },
        {
          title: 'Behavior-Informed Suggestions',
          detail:
            'Surfaces dish-level recommendations aligned with past habits while reserving space to discover new spots.',
        },
        {
          title: 'Explainable Match Reasoning',
          detail:
            'Brief contextual tags clarify why a meal was recommended, building confidence during fast decisions.',
        },
        {
          title: 'Interactive Prototype Flows',
          detail:
            'End-to-end Figma user flows tested conceptually from discovery prompt through dish selection.',
        },
      ],
    },
    processTimeline: [
      {
        phase: '01 · Discover',
        title: 'User Surveys & Competitor Audit',
        description:
          'Used Google Forms surveys and side-by-side audits of Swiggy and Zomato to locate friction in food discovery.',
      },
      {
        phase: '02 · Define',
        title: 'Four Opportunities & PRD',
        description:
          'Articulated four product opportunities, target user needs, user stories, acceptance criteria, and edge-case risks.',
      },
      {
        phase: '03 · Prioritize',
        title: 'MVP Scoping with MoSCoW',
        description:
          'Separated essential recommendation flows from longer-term bets to keep initial validation focused.',
      },
      {
        phase: '04 · Prototype',
        title: 'User Flows & Figma Screens',
        description:
          'Designed interactive flows illustrating preference selection, recommendation cards, and decision handoff.',
      },
      {
        phase: '05 · Evaluate',
        title: 'Metrics & Usability Test Plan',
        description:
          'Defined north-star and guardrail metrics alongside structured usability testing tasks for post-prototype evaluation.',
      },
    ],
    successMetrics: [
      {
        metric: 'Selection Rate',
        purpose:
          'Proposed metric to observe whether users choose items surfaced by personalized recommendations.',
      },
      {
        metric: 'Task Completion Rate',
        purpose:
          'Proposed usability metric tracking successful progression from discovery entry to dish selection.',
      },
      {
        metric: 'Time to Find Food',
        purpose:
          'Proposed efficiency indicator comparing discovery speed against unfiltered catalog browsing.',
      },
    ],
    risksAndMitigations: [
      {
        risk: 'Cold-start irrelevance for new users without order history.',
        mitigation: 'Provide optional quick dietary and budget selectors upfront before relying on behavior.',
      },
      {
        risk: 'Filter bubbles reducing restaurant variety over time.',
        mitigation: 'Reserve explicit discovery slots alongside familiar high-confidence matches.',
      },
      {
        risk: 'Over-reliance on opaque AI suggestions eroding trust.',
        mitigation: 'Display concise reason tags explaining budget, dietary, or taste fit.',
      },
    ],
    keyLearnings: [
      'Scoping an MVP ruthlessly matters more than showcasing complex AI capabilities for their own sake.',
      'Explainability and lightweight control keep personalization helpful rather than intrusive.',
      'Writing clear acceptance criteria alongside Figma flows surfaces edge cases early—such as cold starts and empty filter states.',
    ],
    futureImprovements: [
      'Conduct moderated usability testing sessions with the interactive Figma prototype to validate comprehension.',
      'Explore contextual triggers such as time of day, weather, and group ordering scenarios.',
      'Design an experimentation plan to compare personalized cards against default discovery feeds.',
    ],
    diagramType: 'food',
  },
  {
    slug: 'visora-ai-virtual-outfit-try-on',
    index: '02',
    title: 'Visora — AI Virtual Outfit Try-On',
    shortTitle: 'Visora Try-On',
    category: 'AI Product / Product Development',
    role: 'Product Concept, UX Flow & Development',
    tools: ['Emergent', 'VS Code'],
    coverImage: '/images/visora.jpg',
    coverAlt: 'Visora AI virtual outfit try-on platform preview',
    cardSummary:
      'Conceptualized and developed an AI-powered virtual try-on platform that enables users to visualize outfits on their personal images.',
    highlights: [
      'Identified a personalized online shopping experience problem.',
      'Designed user-centric workflows for upload, selection, and preview.',
      'Developed image upload, outfit selection, and AI visualization experiences.',
      'Built and refined a functional prototype using Emergent and VS Code.',
    ],
    problemStatement:
      'Online apparel shoppers often hesitate to purchase because static catalog photos on unfamiliar models make it difficult to imagine how an outfit will actually look on them. Visora explores a calmer, guided virtual try-on experience that lets users preview outfits using their own personal images.',
    targetUsers: [
      {
        group: 'Online Fashion Shoppers',
        context:
          'Users who want greater confidence in styling and silhouette fit before committing to an online purchase.',
      },
      {
        group: 'Occasion & Wardrobe Planners',
        context:
          'Shoppers comparing multiple outfit styles quickly without needing physical changing rooms.',
      },
    ],
    userPainPoints: [
      'Uncertainty translating studio model photography into personal styling expectations.',
      'Clunky multi-step image upload tools that fail to guide users on framing or photo clarity.',
      'Difficulty comparing outfit options side by side inside a single seamless workflow.',
    ],
    researchInsights: [
      {
        title: 'Personalization Gap in Apparel Browsing',
        detail:
          'Recognized that visualizing garments directly on oneself bridges an emotional and practical gap between browsing and confident decision-making.',
      },
      {
        title: 'Friction-Sensitive Upload Workflows',
        detail:
          'Mapped the core try-on journey to keep image upload, outfit picking, and preview rendering intuitive with minimal cognitive load.',
      },
    ],
    productApproach: [
      'Started from the user confidence problem during online shopping rather than starting with a model API.',
      'Structured the experience around three simple stages: Upload Personal Image → Select Outfit → Visualize Result.',
      'Built and iteratively refined a functional prototype to test flow clarity and evaluate scalability pathways.',
    ],
    featurePrioritization: {
      framework: 'Core Experience Scoping',
      note: 'Focused initial build effort on completing the end-to-end visualization loop cleanly before expanding catalog breadth.',
      stages: [
        {
          label: 'Stage 1 · Functional Core',
          scope: 'Personal photo upload, outfit selection, and AI visualization trigger.',
          focus: 'Validate that the end-to-end journey feels intuitive and reliable.',
        },
        {
          label: 'Stage 2 · Usability Refinement',
          scope: 'Clearer guidance states, smoother transitions, and cleaner outfit browsing layout.',
          focus: 'Remove friction across uploads and repeated outfit switches.',
        },
        {
          label: 'Stage 3 · Scalability Exploration',
          scope: 'Expanded outfit categories and personalized styling recommendations.',
          focus: 'Explore how the product grows beyond single-item previews.',
        },
      ],
    },
    solution: {
      overview:
        'A functional AI-powered virtual try-on web prototype developed with Emergent and refined in VS Code, guiding users smoothly from photo upload to personalized outfit visualization.',
      capabilities: [
        {
          title: 'Guided Image Upload',
          detail: 'Simple upload workflow enabling users to bring their personal images into the session.',
        },
        {
          title: 'Curated Outfit Selection',
          detail: 'Clean selection experience designed for quick switching and visual comparison.',
        },
        {
          title: 'AI Visualization View',
          detail: 'Dedicated output stage focused on clear presentation and seamless re-tries.',
        },
        {
          title: 'Scalable Product Foundation',
          detail: 'Refined codebase structured to accommodate expanded outfit categories and future personalization.',
        },
      ],
    },
    processTimeline: [
      {
        phase: '01 · Identify',
        title: 'Shopping Confidence Problem',
        description: 'Defined the gap between static catalog photos and personal outfit visualization.',
      },
      {
        phase: '02 · Map Flows',
        title: 'Three-Step User Workflow',
        description: 'Structured upload, outfit picking, and preview states to minimize friction.',
      },
      {
        phase: '03 · Build',
        title: 'Prototype in Emergent & VS Code',
        description: 'Translated product requirements into a working virtual try-on application.',
      },
      {
        phase: '04 · Refine',
        title: 'UX Polish & Scalability Review',
        description: 'Improved interaction clarity and explored pathways for recommendations and more categories.',
      },
    ],
    successMetrics: [
      {
        metric: 'Upload-to-Preview Completion',
        purpose: 'Proposed indicator of whether users successfully move through the full try-on flow.',
      },
      {
        metric: 'Repeat Try-Ons per Session',
        purpose: 'Proposed engagement signal tracking exploration across multiple outfit options.',
      },
    ],
    keyLearnings: [
      'Shipping a functional prototype quickly reveals workflow edge cases that static wireframes rarely surface.',
      'AI-powered features feel trustworthy only when the surrounding upload, waiting, and retry states feel calm and clear.',
      'Thinking about future scalability early—categories and recommendations—keeps the initial scope organized.',
    ],
    futureImprovements: [
      'Expand supported outfit categories and accessories for broader styling workflows.',
      'Introduce personalized outfit recommendations aligned with user style preferences.',
      'Add side-by-side look comparison and clearer photo-framing hints before generation.',
    ],
    diagramType: 'visora',
  },
  {
    slug: 'researchmind-multi-agent-ai',
    index: '03',
    title: 'ResearchMind — Multi-Agent AI Research Assistant',
    shortTitle: 'ResearchMind AI',
    category: 'AI Product Development',
    role: 'AI Product Design & Development',
    tools: ['Python', 'LangChain', 'Mistral AI', 'Streamlit'],
    coverImage: '/images/research.jpg',
    coverAlt: 'ResearchMind multi-agent AI research assistant interface preview',
    cardSummary:
      'Designed an AI-powered research assistant that automates research workflows through retrieval, extraction, report generation, and content evaluation.',
    highlights: [
      'Designed structured multi-agent research workflows using LLMs.',
      'Integrated Mistral AI with LangChain for intelligent task delegation.',
      'Built an interactive Streamlit interface for research task management.',
      'Implemented real-time progress tracking and automated report generation.',
    ],
    problemStatement:
      'Conducting structured topic research requires jumping across web search, source extraction, synthesis, and critical review—a fragmented, repetitive workflow. ResearchMind explores how coordinating specialized AI agents inside a transparent interface can streamline end-to-end research while keeping the process visible to the user.',
    targetUsers: [
      {
        group: 'Students & Academic Learners',
        context:
          'Learners conducting literature or topic exploration who need organized starting reports.',
      },
      {
        group: 'Aspiring Analysts & Builders',
        context:
          'Product and tech enthusiasts gathering quick landscape briefings and structured summaries.',
      },
    ],
    userPainPoints: [
      'Context switching across search tabs, note documents, and manual summarization.',
      'Opaque black-box AI responses that hide how information was gathered or reviewed.',
      'Inconsistent output structure requiring heavy manual formatting before sharing or reading.',
    ],
    researchInsights: [
      {
        title: 'Decomposition Beats Single Prompts',
        detail:
          'Breaking research into specialized roles—search, extraction, report drafting, and critique—mirrors how humans actually conduct rigorous research.',
      },
      {
        title: 'Transparency Builds Confidence',
        detail:
          'Real-time progress tracking directly addresses the anxiety of waiting on multi-step LLM pipelines.',
      },
    ],
    productApproach: [
      'Modeled the end-to-end research workflow as four coordinated agent responsibilities rather than one monolithic prompt.',
      'Selected Mistral AI orchestrated through LangChain to enable modular task delegation and structured synthesis.',
      'Prioritized workflow transparency inside Streamlit so users can track execution status and access generated reports easily.',
    ],
    featurePrioritization: {
      framework: 'Pipeline Capability Layering',
      note: 'Built a reliable sequential multi-agent backbone before considering collaboration or export extensions.',
      stages: [
        {
          label: 'Core Retrieval & Extraction',
          scope: 'Web search and structured data extraction agents.',
          focus: 'Ensure clean raw inputs before downstream writing begins.',
        },
        {
          label: 'Synthesis & Critique Loop',
          scope: 'Automated report generation paired with content evaluation/critique.',
          focus: 'Raise output structure and review quality systematically.',
        },
        {
          label: 'Transparent User Interface',
          scope: 'Streamlit workspace with real-time progress indicators.',
          focus: 'Keep research execution legible, accessible, and easy to follow.',
        },
      ],
    },
    solution: {
      overview:
        'A multi-agent AI research assistant pairing LangChain orchestration and Mistral AI with a focused Streamlit interface—automating web retrieval, extraction, structured report drafting, and content critique.',
      capabilities: [
        {
          title: 'Multi-Agent Task Delegation',
          detail: 'Coordinates specialized steps across retrieval, extraction, writing, and evaluation.',
        },
        {
          title: 'Structured Report Generation',
          detail: 'Produces organized research outputs ready for reading and further refinement.',
        },
        {
          title: 'Content Evaluation / Critique',
          detail: 'Adds an automated review stage to assess clarity and completeness of drafted findings.',
        },
        {
          title: 'Real-Time Progress Tracking',
          detail: 'Live Streamlit status updates make multi-step AI orchestration transparent.',
        },
      ],
    },
    processTimeline: [
      {
        phase: '01 · Map',
        title: 'Workflow Decomposition',
        description: 'Broke research down into retrieval, extraction, report generation, and critique.',
      },
      {
        phase: '02 · Orchestrate',
        title: 'LangChain + Mistral AI Setup',
        description: 'Connected agent roles to delegate tasks and pass structured context sequentially.',
      },
      {
        phase: '03 · Interface',
        title: 'Streamlit Workspace Build',
        description: 'Created an interactive interface with clear inputs, output view, and live status tracking.',
      },
      {
        phase: '04 · Evaluate',
        title: 'Quality Review Integration',
        description: 'Incorporated a critique stage to inspect and elevate generated research reports.',
      },
    ],
    successMetrics: [
      {
        metric: 'Workflow Visibility',
        purpose: 'Qualitative criterion ensuring users understand what each agent stage is doing.',
      },
      {
        metric: 'End-to-End Report Completion',
        purpose: 'Operational check tracking reliable progression from query to formatted output.',
      },
    ],
    keyLearnings: [
      'Designing AI products is as much about workflow visibility and trust as it is about model selection.',
      'Modular agent responsibilities make debugging, prompting, and future product iteration much cleaner.',
      'Even a lightweight tool like Streamlit becomes effective when information hierarchy and status feedback are intentional.',
    ],
    futureImprovements: [
      'Add clearer inline source citation trails linked directly to extracted findings.',
      'Support downloadable report formats (Markdown/PDF) and saved research history.',
      'Allow users to edit the research outline before the drafting agent runs.',
    ],
    diagramType: 'researchmind',
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
