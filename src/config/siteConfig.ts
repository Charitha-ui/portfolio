export interface ResumeDocument {
  id: 'pm-full' | 'pm-program';
  label: string;
  subtitle: string;
  path: string;
  downloadName: string;
  pages: number;
  updatedLabel: string;
}

export const siteConfig = {
  name: 'Boora Charitha Sri',
  shortName: 'Charitha Sri',
  initials: 'CS',
  role: 'Aspiring Product Manager',
  secondaryRole: 'UI/UX Designer',
  location: 'Visakhapatnam, India',
  campus: "Vignan's Institute of Information Technology",
  email: 'cherrycharitha78@gmail.com',
  phone: '+91 73306 66805',
  availability: 'Open to Product Management & UI/UX Opportunities',

  /**
   * Real external links preserved directly from the uploaded HTML portfolio.
   */
  externalLinks: {
    googleDriveDesigns: 'https://github.com/Charitha-ui/Design-Repo',
    linkedin: 'https://www.linkedin.com/in/charitha-sri-101a5b2b6/',
    behance: 'https://www.behance.net/cherrycharitha78',
    github: 'https://github.com/Charitha-ui',
    designRepo: 'https://github.com/Charitha-ui/Design-Repo',
    leetcode: 'https://leetcode.com/u/charitha78/',
    researchMindLive: 'https://multi-agent-system-buid2otuts97atfvtxj765.streamlit.app/',
  },

  primaryResumePath: '/resume/resume.pdf',
  resumes: [
    {
      id: 'pm-full',
      label: 'Product Management Resume',
      subtitle: 'Primary · 2-page comprehensive PM & AI product profile',
      path: '/resume/resume.pdf',
      downloadName: 'Boora_Charitha_Sri_Resume.pdf',
      pages: 2,
      updatedLabel: 'Primary Resume',
    },
    {
      id: 'pm-program',
      label: 'PM & Program Management Resume',
      subtitle: 'Concise · 1-page product & program execution version',
      path: '/resume/Boora_Charitha_Sri_PM_Program_Resume.pdf',
      downloadName: 'Boora_Charitha_Sri_PM_Program_Resume.pdf',
      pages: 1,
      updatedLabel: '1-Page Edition',
    },
  ] as ResumeDocument[],

  navItems: [
    { label: 'About', id: 'about', href: '/#about' },
    { label: 'Projects', id: 'projects', href: '/#projects' },
    { label: 'Experience', id: 'experience', href: '/#experience' },
    { label: 'Leadership', id: 'leadership', href: '/#leadership' },
    { label: 'Designs', id: 'designs', href: '/#designs' },
    { label: 'Skills', id: 'skills', href: '/#skills' },
    { label: 'Contact', id: 'contact', href: '/#contact' },
  ],
};

export function isConfiguredDriveUrl(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.includes('[INSERT') &&
    (trimmed.startsWith('https://') || trimmed.startsWith('http://'))
  );
}
