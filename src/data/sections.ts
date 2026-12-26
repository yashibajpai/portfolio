export interface PortfolioSection {
  id: string;
  title: string;
  items: string[];
}

export const sections: PortfolioSection[] = [
  {
    id: 'about',
    title: 'About',
    items: ['[Describe your background and interests.]'],
  },
  {
    id: 'education',
    title: 'Education',
    items: ['[Degree, institution and dates]'],
  },
  {
    id: 'experience',
    title: 'Experience',
    items: ['[Role, organization, dates and contributions]'],
  },
  {
    id: 'research',
    title: 'Research',
    items: ['[Research topic, collaborators and findings]'],
  },
  {
    id: 'projects',
    title: 'Projects',
    items: ['[Project name, description and link]'],
  },
  {
    id: 'skills',
    title: 'Skills',
    items: ['[Your skills and tools]'],
  },
  {
    id: 'contact',
    title: 'Contact',
    items: ['[Your preferred contact details]'],
  },
];
