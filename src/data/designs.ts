export interface DesignPreview {
  id: string;
  index: string;
  title: string;
  category: 'Product UI' | 'Mobile UX' | 'Design System' | 'Brand & Visuals';
  subtitle: string;
  context: string;
  image: string;
  alt: string;
  visualVariant?: 'mobile-flows';
  tools: string[];
  aspect: 'landscape' | 'wide';
}

export const designCategories = [
  'All',
  'Product UI',
  'Mobile UX',
  'Design System',
  'Brand & Visuals',
] as const;

export type DesignCategoryFilter = (typeof designCategories)[number];

/**
 * Curated UI/UX design preview items.
 * Preview assets live separately in /public/designs/ (see /designs/README.md).
 * Clicking any item or "Explore All 30+ Designs" routes to the single configurable
 * Google Drive URL in src/config/siteConfig.ts.
 */
export const designPreviews: DesignPreview[] = [
  {
    id: 'logistics-workflow',
    index: '01',
    title: 'Logistics Booking & Onboarding Flow',
    category: 'Product UI',
    subtitle: 'Web workflows designed around shipment booking and partner onboarding clarity.',
    context: 'Inspired by B2B logistics product flows',
    image: '/designs/design-logistics-workflow.jpg',
    alt: 'Editorial preview of a B2B logistics shipment booking dashboard and partner onboarding flow',
    tools: ['Figma', 'User Flows', 'Prototyping'],
    aspect: 'wide',
  },
  {
    id: 'brand-posters',
    index: '02',
    title: 'Hackathon & Workshop Visual Identity',
    category: 'Brand & Visuals',
    subtitle: 'Editorial posters, banners, and brand assets built for campus tech communities.',
    context: 'SusHacks 2.0 · Decode Design · Community Creatives',
    image: '/designs/design-brand-posters.jpg',
    alt: 'Minimalist Swiss-editorial poster mockups and brand identity cards',
    tools: ['Figma', 'Canva', 'Typography'],
    aspect: 'landscape',
  },
  {
    id: 'mobile-flows',
    index: '03',
    title: 'Calm Mobile Onboarding & Flows',
    category: 'Mobile UX',
    subtitle: 'Intuitive mobile screens balancing clear hierarchy, spacing, and effortless actions.',
    context: 'Selected Mobile UI Explorations',
    image: '/designs/design-mobile-flows.jpg',
    alt: 'Minimalist angled mobile app screens showcasing calm onboarding and habit tracking flows',
    visualVariant: 'mobile-flows',
    tools: ['Figma', 'Interaction Design', 'Wireframing'],
    aspect: 'landscape',
  },
  {
    id: 'design-system-kit',
    index: '04',
    title: 'Modular UI Component System',
    category: 'Design System',
    subtitle: 'Reusable typography, color tokens, input states, and clean layout primitives.',
    context: '30-Day Design Challenge · Mosaicra (Figma, Linear)',
    image: '/designs/design-system-kit.jpg',
    alt: 'Clean minimalist design system and component sheet layout preview',
    tools: ['Figma', 'Linear', 'Design Tokens'],
    aspect: 'wide',
  },
];

export const designChallengeNote = {
  title: '30-Day Design Challenge — Mosaicra',
  tools: ['Figma', 'Linear'],
  description:
    'Practiced daily iterative UI/UX execution while using Linear for task tracking, workflow organization, and structured progress monitoring.',
};
