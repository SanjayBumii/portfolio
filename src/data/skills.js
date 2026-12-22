export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    categoryNumber: '01',
    description: 'Building modern, responsive, and user-friendly web interfaces.',
    iconName: 'Layout',
    skills: [
      { name: 'HTML', tag: 'Semantic Markup' },
      { name: 'CSS', tag: 'Modern Layout & Styling' },
      { name: 'JavaScript', tag: 'ES6+ & Async Logic' },
      { name: 'React.js', tag: 'Component UI Library' },
      { name: 'Bootstrap', tag: 'Responsive UI Framework' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    categoryNumber: '02',
    description: 'Engineering server-side APIs, authentication, and secure backend logic.',
    iconName: 'Server',
    skills: [
      { name: 'Node.js', tag: 'JavaScript Runtime' },
      { name: 'Express.js', tag: 'RESTful Web Framework' },
      { name: 'REST API', tag: 'HTTP Endpoints & JSON' },
      { name: 'JWT', tag: 'Token Authentication' },
      { name: 'bcrypt', tag: 'Password Hashing' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    categoryNumber: '03',
    description: 'Document storage, collections, and persistent application data.',
    iconName: 'Database',
    skills: [
      { name: 'MongoDB', tag: 'NoSQL Document Database' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    categoryNumber: '04',
    description: 'Core programming fundamentals and object-oriented problem solving.',
    iconName: 'Code2',
    skills: [
      { name: 'Java', tag: 'OOP Fundamentals' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    categoryNumber: '05',
    description: 'Everyday tools for coding, API testing, version control, and collaboration.',
    iconName: 'Wrench',
    skills: [
      { name: 'VS Code', tag: 'Primary Code Editor' },
      { name: 'Postman', tag: 'API Testing & Debugging' },
      { name: 'Git', tag: 'Version Control System' },
      { name: 'GitHub', tag: 'Repository Hosting' },
    ],
  },
];

export const mernStackFlow = [
  {
    step: '01',
    name: 'MongoDB',
    role: 'Document Database',
    color: '#B6FF00',
    description: 'NoSQL document store handling schema data storage and JSON collections.',
  },
  {
    step: '02',
    name: 'Express.js',
    role: 'Backend Framework',
    color: '#4F95E8',
    description: 'Minimalist web application framework for routing and middleware architecture.',
  },
  {
    step: '03',
    name: 'React.js',
    role: 'Frontend UI Library',
    color: '#B6FF00',
    description: 'Component-driven interface library for reactive, fast single-page applications.',
  },
  {
    step: '04',
    name: 'Node.js',
    role: 'JavaScript Runtime',
    color: '#4F95E8',
    description: 'Asynchronous event-driven server runtime powering scalable network applications.',
  },
];
