import expenseImg from '../assets/project-expense.svg';
import ecommerceImg from '../assets/project-ecommerce.svg';

export const projects = [
  {
    id: 'expense-tracker',
    number: '01',
    title: 'Expense Tracker',
    subtitle: 'Full-Stack Personal Expense Management System',
    date: '08/2026 – 09/2026',
    category: 'Full Stack MERN',
    image: expenseImg,
    description:
      'Developed a full-stack expense management application using the MERN stack. Designed a responsive and user-friendly interface for managing personal finances with real-time tracking.',
    features: [
      'Implemented secure user authentication and session management',
      'Expense tracking with real-time calculation of balances and cashflow',
      'Category-wise expense management for organized budgeting',
      'Savings goal tracking and visual analytical reports',
      'Integrated REST APIs with MongoDB for storing and retrieving user and expense data',
      'Designed a responsive, user-friendly interface tailored for desktop and mobile',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'REST API'],
    github: '#',
    liveDemo: '#',
    accentColor: '#8b5cf6',
  },
  {
    id: 'ecommerce',
    number: '02',
    title: 'E-Commerce',
    subtitle: 'Modern Responsive Digital Storefront Application',
    date: '02/2026 – 03/2026',
    category: 'Frontend React',
    image: ecommerceImg,
    description:
      'E-Commerce Website developed using React.js, JavaScript, HTML, and CSS with smooth product browsing, category navigation, and checkout workflow.',
    features: [
      'Product browsing with detailed item presentations and imagery',
      'Category navigation for quick filtering across tech items',
      'Shopping cart with dynamic quantity adjustments and subtotal recalculation',
      'Order placement workflow with responsive review forms',
      'Responsive interface ensuring flawless execution across all screen sizes',
      'User-friendly design crafted with clean, modern web aesthetics',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    github: '#',
    liveDemo: '#',
    accentColor: '#f59e0b',
  },
];
