import { Experience, Education, Project, SkillCategory } from '@/lib/types';

export const PERSONAL_DATA = {
  name: 'Munir Ahmed',
  role: 'Full Stack Developer',
  intro: 'Crafting elegant digital solutions with modern web technologies. Passionate about clean code, user experience, and scalable architecture.',
  email: 'munir@example.com',
};

export const SKILLS: SkillCategory[] = [
  {
    name: 'Backend & CMS',
    skills: [
      { name: 'PHP', level: 90 },
      { name: 'Laravel', level: 85 },
      { name: 'MySQL', level: 88 },
      { name: 'Magento', level: 80 },
      { name: 'WooCommerce', level: 85 },
      { name: 'Shopify', level: 75 },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'HTML/CSS', level: 95 },
      { name: 'Bootstrap', level: 90 },
      { name: 'JavaScript', level: 92 },
      { name: 'React', level: 88 },
      { name: 'Next.js', level: 85 },
      { name: 'TypeScript', level: 84 },
    ],
  },
  {
    name: 'Styling & UI',
    skills: [
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Sass/SCSS', level: 85 },
      { name: 'Framer Motion', level: 80 },
      { name: 'UI/UX Design', level: 78 },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    company: 'Tech Solutions Inc',
    position: 'Senior Full Stack Developer',
    period: '2022 - Present',
    description:
      'Leading development of enterprise e-commerce solutions. Architected scalable Laravel backends and modern React frontends. Managed team of 3 developers and collaborated with product managers on feature roadmaps.',
    technologies: ['Laravel', 'React', 'MySQL', 'Docker', 'AWS'],
  },
  {
    id: '2',
    company: 'Digital Agency Pro',
    position: 'Full Stack Developer',
    period: '2020 - 2022',
    description:
      'Developed and maintained 15+ client websites using PHP and WordPress. Implemented custom Magento solutions for e-commerce clients. Optimized site performance resulting in 40% faster load times.',
    technologies: ['PHP', 'WordPress', 'Magento', 'JavaScript', 'MySQL'],
  },
  {
    id: '3',
    company: 'StartUp Labs',
    position: 'Junior Developer',
    period: '2019 - 2020',
    description:
      'Built responsive web applications using HTML, CSS, and JavaScript. Created REST APIs with PHP. Assisted in migrating legacy systems to modern tech stack.',
    technologies: ['HTML/CSS', 'JavaScript', 'PHP', 'Bootstrap', 'MySQL'],
  },
];

export const EDUCATION: Education[] = [
  {
    id: '1',
    institution: 'University of Technology',
    degree: "Bachelor's Degree",
    field: 'Computer Science',
    year: '2019',
  },
  {
    id: '2',
    institution: 'Advanced Coding Institute',
    degree: 'Full Stack Web Development',
    field: 'Professional Certification',
    year: '2020',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    shortDescription: 'Modern e-commerce platform with advanced filtering',
    description:
      'Built a full-featured e-commerce platform with Laravel backend and React frontend. Integrated payment gateway, inventory management, and admin dashboard. Features include product filtering, recommendations, and real-time order tracking.',
    technologies: ['Laravel', 'React', 'MySQL', 'Stripe', 'Docker'],
    github: 'https://github.com',
    link: 'https://example.com',
  },
  {
    id: '2',
    title: 'Content Management System',
    shortDescription: 'Custom CMS for digital content management',
    description:
      'Developed a custom CMS with user authentication, role-based access control, and content scheduling. Features include bulk upload, media library, and SEO optimization tools. Used for managing 100+ digital publications.',
    technologies: ['PHP', 'Laravel', 'Vue.js', 'PostgreSQL', 'Redis'],
    github: 'https://github.com',
    link: 'https://example.com',
  },
  {
    id: '3',
    title: 'Analytics Dashboard',
    shortDescription: 'Real-time analytics and reporting dashboard',
    description:
      'Created real-time analytics dashboard with data visualization using Chart.js. Integrated with multiple data sources. Dashboard processes 1M+ events daily with sub-second query response times.',
    technologies: ['Next.js', 'TypeScript', 'D3.js', 'MongoDB', 'WebSocket'],
    github: 'https://github.com',
    link: 'https://example.com',
  },
  {
    id: '4',
    title: 'Mobile App Backend',
    shortDescription: 'REST API for iOS and Android apps',
    description:
      'Designed and built RESTful API handling 50K+ daily active users. Implemented caching strategies, rate limiting, and comprehensive logging. Achieved 99.9% uptime with automated deployment pipeline.',
    technologies: ['Laravel', 'MySQL', 'Redis', 'JWT', 'CI/CD'],
    github: 'https://github.com',
    link: 'https://example.com',
  },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  email: 'ashir@example.com',
};
