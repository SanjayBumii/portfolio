import expenseImg from '../assets/project-expense.svg';
import ecommerceImg from '../assets/project-ecommerce.svg';

export const projects = [
  {
    id: 'expense-tracker',
    number: '01',
    title: 'Expense Tracker',
    subtitle: 'Personal Finance Management System',
    date: '08/2026 – 09/2026',
    category: 'MERN Stack',
    featured: true,
    image: expenseImg,
    description:
      'Developed a MERN Stack-based Expense Tracker application to manage personal income, expenses and savings. Implemented user authentication, expense management, category-wise tracking and an admin dashboard.',
    features: [
      'User authentication secured with JWT and bcrypt password hashing',
      'Personal income, expense, and savings tracking',
      'Category-wise expense management for organized budgeting',
      'Admin dashboard for managing and monitoring records',
      'REST API integration with MongoDB for persistent data storage',
      'Responsive UI built for desktop and mobile devices',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: '',
    liveDemo: 'https://expensetrackerfrontend-eight.vercel.app/',
    accentColor: '#B6FF00',
  },
  {
    id: 'ecommerce',
    number: '02',
    title: 'E-Commerce',
    subtitle: 'Modern Responsive Digital Storefront Application',
    date: '02/2026 – 03/2026',
    category: 'Frontend React',
    featured: false,
    image: ecommerceImg,
    description:
      'E-Commerce Website developed using React.js, JavaScript, HTML, and CSS with smooth product browsing, category navigation, and checkout workflow.',
    features: [
      'Product browsing with detailed item presentations and imagery',
      'Category navigation for quick filtering across items',
      'Shopping cart with dynamic quantity adjustments and subtotal recalculation',
      'Order placement workflow with responsive review forms',
      'Responsive interface across desktop and mobile screen sizes',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    github: '',
    liveDemo: '',
    accentColor: '#093E78',
  },
];
