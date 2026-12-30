export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  focusTags: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: 'mobizo',
    role: 'UI/UX Design Intern',
    organization: 'Mobizo',
    period: 'July 2026 – October 2026',
    type: 'Internship',
    summary:
      'Improved end-to-end logistics workflows, connecting product requirements and stakeholder feedback with clear, usable product interfaces.',
    highlights: [
      'Designed and improved end-to-end logistics workflows, including shipment booking and partner onboarding, simplifying product interactions.',
      'Translated product requirements and stakeholder feedback into user-centric design solutions, identifying usability gaps and aligning improvements with business objectives.',
      'Collaborated with cross-functional team members to review design iterations, incorporate feedback, and refine user flows.',
      'Contributed to website pages, company logo assets, and promotional banners while maintaining brand consistency.',
    ],
    focusTags: ['Product Workflows', 'Usability Gaps', 'Stakeholder Alignment', 'Brand Execution'],
  },
  {
    id: 'algozenith',
    role: 'UI/UX Lead',
    organization: 'AlgoZenith Student Chapter, VIIT',
    period: 'September 2025 – May 2026',
    type: 'Leadership',
    summary:
      'Led community UI/UX initiatives, structuring practical workshops and peer feedback loops to build stronger design fluency on campus.',
    highlights: [
      'Mentored 100+ students through interactive workshops, hands-on design activities, and practical learning sessions.',
      'Planned and delivered structured sessions covering design principles, wireframing, prototyping, and usability practices.',
      'Led collaborative learning initiatives and provided constructive feedback on visual hierarchy, navigation, and interface usability.',
    ],
    focusTags: ['Mentorship', 'Workshop Planning', 'Wireframing', 'Design Critique'],
  },
  {
    id: 'sushacks',
    role: 'Lead Organizer',
    organization: 'SuperSus, SusHacks 2.0',
    period: 'April 2026',
    type: 'Program Operations',
    summary:
      'Directed end-to-end operations for two 24-hour hackathons, coordinating participants, mentors, sponsors, and delivery timelines.',
    highlights: [
      'Coordinated two 24-hour hackathons involving 500+ participants across mentors, sponsors, and organizing teams.',
      'Managed end-to-end planning, resource allocation, task delegation, timelines, and deliverable tracking to resolve execution challenges.',
      'Handled cross-functional communication and created promotional posters, banners, and event creatives supporting brand consistency.',
    ],
    focusTags: ['Program Execution', 'Stakeholder Coordination', 'Timelines', 'Event Creatives'],
  },
];
