import {
  Code,
  Facebook,
  Github,
  Linkedin,
  Mail,
  type LucideIcon,
} from 'lucide-react';

// All of the portfolio's text lives here, so adding a project or a job
// means editing this file only.

export const profile = {
  name: 'Md. Abrar Rahman Shafin',
  role: 'Trainee Application Analyst',
  company: 'Data Edge Limited',
  title: 'Full Stack Developer',
  tagline:
    'Crafting elegant solutions to complex problems through clean, efficient code and innovative design.',
  email: 'abrarrahman80@gmail.com',
};

export type Social = { label: string; href: string; icon: LucideIcon };

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/EbrerRamen', icon: Github },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/md-abrar-rahman-shafin-7a97b825b/',
    icon: Linkedin,
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/abrar_rayman/',
    icon: Code,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/abrar.rahman.752002/',
    icon: Facebook,
  },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
];

export const experience = [
  {
    role: 'Trainee Application Analyst',
    company: 'Data Edge Limited',
    period: 'October 2026 – Present',
    current: true,
  },
];

export const education = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    school: 'BRAC University',
    period: '2021 – 2025',
    result: 'CGPA 3.70 / 4.00',
  },
  {
    degree: 'Higher Secondary Certificate',
    school: 'National Ideal College',
    period: '2020',
    result: 'GPA 5.00 / 5.00',
  },
  {
    degree: 'Secondary School Certificate',
    school: 'Motijheel Govt. Boys’ High School',
    period: '2018',
    result: 'GPA 5.00 / 5.00',
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript'] },
  {
    group: 'Web',
    items: [
      'Django',
      'Flask',
      'React.js',
      'Express.js',
      'Node.js',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Bootstrap',
      'jQuery',
    ],
  },
  { group: 'Databases', items: ['MySQL', 'MongoDB'] },
  {
    group: 'ML / Data',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow'],
  },
  { group: 'Tools', items: ['Git', 'GitHub', 'Jira', 'Postman'] },
];

export const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Bengali', level: 'Native' },
];

export const strengths = [
  'Problem-solving',
  'Teamwork',
  'Adaptability',
  'Algorithmic thinking',
];

export type ProjectCategory = 'Web' | 'Mobile' | 'Machine Learning';

export type Project = {
  title: string;
  description: string;
  link: string;
  category: ProjectCategory;
  tags: string[];
  // Featured projects take a double-width card.
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Valorant Hub',
    description:
      'Interactive web application to explore Valorant agents, gamemodes, maps, and weapons using real-time data from valorant-api.com. Includes agent filtering, detailed ability breakdowns with key bindings, and responsive UI built with EJS, Bootstrap, and Node.js.',
    link: 'https://valorant-hub-production.up.railway.app/',
    category: 'Web',
    tags: ['Node.js', 'EJS', 'Bootstrap', 'REST API'],
    featured: true,
  },
  {
    title: 'AI-Powered Resume Analyzer',
    description:
      'Full-stack platform analyzing resumes, providing skill feedback, and generating tailored cover letters.',
    link: 'https://ai-career-coach-one-rho.vercel.app',
    category: 'Web',
    tags: ['Full Stack', 'AI'],
  },
  {
    title: 'Movie Finder Web App',
    description:
      'React-based web app to explore trending movies in real-time via the TMDB API. Built with Appwrite and deployed on Vercel.',
    link: 'https://react-movie-webapp-beta.vercel.app/',
    category: 'Web',
    tags: ['React', 'TMDB API', 'Appwrite', 'Vercel'],
  },
  {
    title: 'Simon Game',
    description:
      'Classic Simon Says memory game built for the web—repeat the color sequence as it grows longer each round.',
    link: 'https://ebrerramen.github.io/simon-game/',
    category: 'Web',
    tags: ['JavaScript', 'Game'],
  },
  {
    title: 'Inkwell',
    description:
      'Full-stack blog application built with Node.js, Express, EJS, and Bootstrap—create, edit, delete, and search/filter posts with a responsive interface.',
    link: 'https://blog-web-app-production-1743.up.railway.app/',
    category: 'Web',
    tags: ['Node.js', 'Express', 'EJS', 'Bootstrap'],
  },
  {
    title: 'Movie Explorer — iOS App',
    description:
      'Cross-platform mobile app built with React Native and Expo to explore latest, trending, and searched movies. Integrates TMDB API for real-time movie data and Appwrite backend for tracking trending searches. Includes movie search, detailed movie pages with ratings, genres, budget, and production info, all within a smooth and responsive UI.',
    link: 'https://github.com/EbrerRamen/ios_movie_app',
    category: 'Mobile',
    tags: ['React Native', 'Expo', 'TMDB API', 'Appwrite'],
    featured: true,
  },
  {
    title: 'Mobile Benchmarking',
    description:
      'Comprehensive mobile device benchmarking app with real-time performance comparison.',
    link: 'https://mobile-benchmarking-frontend.onrender.com',
    category: 'Web',
    tags: ['Full Stack'],
  },
  {
    title: 'DayMate - AI Day Planner',
    description:
      'A personal productivity web app that provides real-time weather, top news, and an AI-powered daily planner. Built with FastAPI, React, and OpenAI API.',
    link: 'https://daymate-ten.vercel.app/',
    category: 'Web',
    tags: ['FastAPI', 'React', 'OpenAI API'],
  },
  {
    title: 'Credit Score Prediction Model',
    description:
      'Predicted credit scores using classification algorithms (KNN, Decision Trees, Random Forest) with preprocessing and feature engineering.',
    link: 'https://github.com/EbrerRamen/CreditScorePrediction',
    category: 'Machine Learning',
    tags: ['KNN', 'Decision Trees', 'Random Forest'],
  },
  {
    title: 'Traffic Situation Prediction',
    description:
      'Built ML models to classify traffic conditions using ~3,000 records; achieved 89% accuracy after feature engineering.',
    link: 'https://github.com/EbrerRamen/TrafficSituationPrediction',
    category: 'Machine Learning',
    tags: ['Classification', 'Feature Engineering'],
  },
];

export const thesis = {
  title: 'Automated Species Identification in Camera Trap Images',
  tags: [
    'Faster R-CNN',
    'Swin Transformer',
    'BiFPN',
    'ViT',
    'EfficientNetV2',
    'YOLOv11',
    'LLaVA',
    'Kosmos',
    'Idefics',
  ],
};
