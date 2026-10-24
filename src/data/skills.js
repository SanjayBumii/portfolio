export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    categoryNumber: '01',
    description: 'Building responsive, high-performance, and interactive web user interfaces.',
    iconName: 'Layout',
    skills: [
      { name: 'React.js', tag: 'Core Library' },
      { name: 'JavaScript', tag: 'ES6+ Language' },
      { name: 'HTML', tag: 'Semantic Markup' },
      { name: 'CSS', tag: 'Styling & Flex/Grid' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    categoryNumber: '02',
    description: 'Engineering server-side routing, logic, and asynchronous JavaScript execution.',
    iconName: 'Server',
    skills: [
      { name: 'Node.js', tag: 'Runtime Environment' },
      { name: 'Express.js', tag: 'Web Framework' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    categoryNumber: '03',
    description: 'Document database storage, JSON collections, and schema data persistence.',
    iconName: 'Database',
    skills: [
      { name: 'MongoDB', tag: 'NoSQL Document Store' },
    ],
  },
  {
    id: 'api',
    title: 'API Architecture',
    categoryNumber: '04',
    description: 'Connecting decoupled client applications with backend data services.',
    iconName: 'Network',
    skills: [
      { name: 'REST API', tag: 'HTTP Endpoints & JSON' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    categoryNumber: '05',
    description: 'Modern development environment, version control, and code collaboration.',
    iconName: 'Wrench',
    skills: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Repository Hosting' },
      { name: 'VS Code', tag: 'Primary IDE' },
    ],
  },
];

export const mernStackFlow = [
  {
    step: '01',
    name: 'MongoDB',
    role: 'Document Database',
    color: '#10b981',
    description: 'NoSQL document store handling schema data storage and JSON collections.',
  },
  {
    step: '02',
    name: 'Express.js',
    role: 'Backend Framework',
    color: '#a855f7',
    description: 'Minimalist web application framework for routing and middleware architecture.',
  },
  {
    step: '03',
    name: 'React.js',
    role: 'Frontend UI Library',
    color: '#38bdf8',
    description: 'Component-driven interface library for reactive, fast single-page applications.',
  },
  {
    step: '04',
    name: 'Node.js',
    role: 'JavaScript Runtime',
    color: '#22c55e',
    description: 'Asynchronous event-driven server runtime powering scalable network applications.',
  },
];
