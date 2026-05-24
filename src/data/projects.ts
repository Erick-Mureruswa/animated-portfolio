export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string | null;
  category: 'Frontend' | 'Full Stack' | 'Desktop' | 'Mobile';
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'XTech Agency',
    description:
      'Premium tech agency website built with React and GSAP. Features scroll-triggered animations, 3D effects, and showcases AI integration, web development, and software services.',
    tech: ['React', 'GSAP', 'ScrollTrigger', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Erick-Mureruswa',
    demo: null,
    category: 'Frontend',
    featured: true,
  },
  {
    id: 2,
    title: 'Job Search Board',
    description:
      'Full-stack job search and listing platform. Employers post opportunities, candidates apply — built with Laravel backend and JavaScript frontend with a clean, functional UI.',
    tech: ['Laravel', 'PHP', 'JavaScript', 'MySQL', 'HTML5'],
    github: 'https://github.com/Erick-Mureruswa/attached-',
    demo: null,
    category: 'Full Stack',
    featured: true,
  },
  {
    id: 3,
    title: 'NadoTech GSAP Website',
    description:
      'Highly interactive animated website showcasing advanced GSAP techniques including SplitText reveals, ScrollTrigger animations, and smooth parallax scrolling effects.',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'HTML5', 'CSS3'],
    github: 'https://github.com/Erick-Mureruswa/NadoTech-Gsap-Website',
    demo: null,
    category: 'Frontend',
    featured: true,
  },
  {
    id: 4,
    title: 'MERN Stack App',
    description:
      'Full-stack web application with separate frontend and backend repos. RESTful API built with Express.js and MongoDB, consumed by a React frontend with modern UI patterns.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript'],
    github: 'https://github.com/Erick-Mureruswa/mernFront',
    demo: null,
    category: 'Full Stack',
    featured: true,
  },
  {
    id: 5,
    title: 'Python Weather App',
    description:
      'Desktop weather application powered by PyQt5 with a clean GUI. Fetches real-time weather data from the OpenWeather API with dynamic icons and temperature display.',
    tech: ['Python', 'PyQt5', 'OpenWeather API', 'REST API'],
    github: 'https://github.com/Erick-Mureruswa/python-API-weather-App',
    demo: null,
    category: 'Desktop',
    featured: false,
  },
  {
    id: 6,
    title: 'Food Delivery App',
    description:
      'Modern food delivery web application with interactive item listing, cart management, and smooth ordering experience built with JavaScript and React.',
    tech: ['JavaScript', 'React', 'CSS3', 'HTML5'],
    github: 'https://github.com/Erick-Mureruswa/food-del',
    demo: null,
    category: 'Frontend',
    featured: false,
  },
  {
    id: 7,
    title: 'Java Alarm Clock',
    description:
      'Desktop alarm clock application built in Java with a styled CSS interface. Features time display, alarm setting, and notification system.',
    tech: ['Java', 'CSS', 'Desktop App'],
    github: 'https://github.com/Erick-Mureruswa/Java-Alarm-Clock',
    demo: null,
    category: 'Desktop',
    featured: false,
  },
  {
    id: 8,
    title: 'Banking API Gateway',
    description:
      'Production-ready banking system featuring OAuth2 authentication (password, refresh token, and client credentials flows), dual REST and GraphQL APIs, role-based access control (customer / teller / admin), per-endpoint rate limiting, and full audit logging to MongoDB. Includes a React dashboard for account and transaction management.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'GraphQL', 'Apollo Server', 'OAuth2', 'JWT', 'Railway'],
    github: 'https://github.com/Erick-Mureruswa/BankingAuthSystem-MERN',
    demo: 'https://banking-oauth.vercel.app',
    category: 'Full Stack',
    featured: true,
  },
  {
    id: 9,
    title: 'React To-Do App',
    description:
      'Lightweight task management app built with React and Vite. Supports task creation, completion toggling, and a clean minimal UI focused on usability.',
    tech: ['React', 'JavaScript', 'Vite', 'CSS3'],
    github: 'https://github.com/Erick-Mureruswa/To-Do-React',
    demo: null,
    category: 'Frontend',
    featured: false,
  },
  {
    id: 10,
    title: 'DripRank',
    description:
      'Streetwear design competition platform where users create custom clothing in an interactive 3D studio, submit designs to weekly ranked competitions, like and vote on community entries, and purchase limited-edition drops with live countdown timers. Features Supabase auth, an admin dashboard, and user profiles.',
    tech: ['React', 'Three.js', 'React Three Fiber', 'Supabase', 'GSAP', 'Zustand', 'Tailwind CSS'],
    github: 'https://github.com/Erick-Mureruswa',
    demo: 'https://driprank.vercel.app',
    category: 'Full Stack',
    featured: true,
  },
];
