import { Icons } from '@/components/icons';
import { HomeIcon, NotebookIcon } from 'lucide-react';

export const DATA = {
  name: 'Sarthak GC',
  initials: 'S',
  url: 'https://sarthakgc.com.np',
  location: 'Lalitpur, Nepal',
  locationLink: 'www.google.com/maps/place/lalitpur nepal',
  description: 'I enjoy coding',
  summary:
    'Aspiring backend developer exploring the world of scalable systems. Currently building using TypeScript, Node.js, and Express while learning more about scalable and practical skills. Always excited to learn new technologies and work on systems that can scale effectively.',
  avatarUrl: '/me.png',
  skills: [
    'Express.js',
    'Websockets',
    'WRTC',
    'Redis',
    'TypeScript',
    'Nodejs',
    'Docker',
    'PostgreSQL',
    'React',
    'Hono',
    'Zod',
  ],
  navbar: [
    { href: '/', icon: HomeIcon, label: 'Home' },
    { href: '/blog', icon: NotebookIcon, label: 'Blog' },
  ],
  contact: {
    email: 'sarthakgc.np@gmail.com',
    tel: '+123456789',
    social: {
      GitHub: {
        name: 'GitHub',
        url: 'https://github.com/sarthak-gc',
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: 'LinkedIn',
        url: 'https://linkedin.com/in/sarthak-gc',
        icon: Icons.linkedin,

        navbar: true,
      },
      Email: {
        name: 'Send Email',
        url: 'sarthakgc.np@gmail.com',
        icon: Icons.email,
        navbar: true,
      },
      X: {
        name: 'sarthak',
        url: 'x.com/sarthak',
        icon: Icons.x,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: 'MSP Solution',
      href: 'https://mspsolution.com.np/',
      badges: [],
      location: 'Tinkune, Nepal',
      title: 'Backend Intern',
      logoUrl: 'https://mspsolution.com.np/src/assets/companyLogo.png',
      start: '2026',
      end: 'Present',
      description:
        "• Developed a comprehensive web API for a client's backend from scratch\n• Designed visitor tracking system with daily analytics and dashboard reporting\n• Developed multi-role authentication system with member registration, OTP verification, and admin controls",
    },
  ],
  education: [
    {
      school: 'Patan Multiple Campus',
      href: 'https://pmc.tu.edu.np/',
      degree: 'BCA',
      logoUrl: 'https://pmc.tu.edu.np/assets/logo.png',
      start: '2022',
      end: 'Present',
    },
    {
      school: 'Everest English Boarding Higher Secondary School',
      href: 'https://www.everest.edu.np',
      degree: 'High Secondary',
      logoUrl: 'https://www.everest.edu.np/images/logo.png',
      start: '2012',
      end: '2022',
    },
  ],
  projects: [
    {
      title: 'AI Chat Application Demo',
      href: '#',
      dates: '',
      active: true,
      description:
        'Developed a full-stack AI chat interface integrating AI models via Vercel AI SDK. Implemented long-term memory for AI interactions using Mem0ai to enhance conversational context. Built a robust backend with secure authentication (JWT), image uploads (Cloudinary), and database management (Prisma).',
      technologies: [
        'React',
        'TypeScript',
        'TailwindCSS',
        'Express',
        'Node.js',
        'Prisma',
        'AI SDK',
        'Mem0ai',
        'Cloudinary',
      ],
      links: [
        {
          type: 'Code',
          href: 'https://github.com/sarthak-gc/chat_jpt',
          icon: <Icons.github className="size-3" />,
        },
        {
          type: 'Video',
          href: 'https://drive.google.com/file/d/1Ezmk8sn-OlZyuzGT7J8riIhuQP4AF1vu/view',
          icon: <Icons.googleDrive className="size-3" />,
        },
      ],
      image: '',
      video:
        'https://drive.google.com/file/d/1Ezmk8sn-OlZyuzGT7J8riIhuQP4AF1vu/view',
    },
    {
      title: 'Real-time Multiplayer Chess',
      href: 'http://chess.sarthakgc.com.np',
      dates: '',
      active: true,
      description:
        'Engineered a robust real-time multiplayer platform with WebSocket reconnection logic to ensure players get reconnected to the game. Architected a reliable data persistence layer using PostgreSQL and Prisma to store detailed game history and player statistics. Implemented a scalable job queue system with BullMQ and Redis to handle matchmaking and efficient game processing.',
      technologies: [
        'React',
        'TypeScript',
        'WebSockets',
        'Redis',
        'BullMQ',
        'Prisma',
        'Express',
        'Zustand',
        'TailwindCSS',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://chess.sarthakgc.com.np',
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: 'Code',
          href: 'https://github.com/sarthak-gc/chess.com-new',
          icon: <Icons.github className="size-3" />,
        },
        {
          type: 'Video',
          href: 'http://drive.google.com/file/d/12KzxObsSpup6X3gAApBLSxXJKcoZ8SuK/',
          icon: <Icons.googleDrive className="size-3" />,
        },
      ],
      image: '',
      video:
        'http://drive.google.com/file/d/12KzxObsSpup6X3gAApBLSxXJKcoZ8SuK/',
    },
    {
      title: 'Social Media App',
      href: 'https://social-media.sarthakgc.com.np',
      dates: 'May 2024 - Jun 2024',
      active: true,
      description:
        'Developed a full-feature social media application with secure authentication and robust content management capabilities. Engineered real-time social interaction systems, including friend requests and notifications, fostering user engagement. Integrated Cloudinary for seamless high-resolution image uploads and optimized media delivery.',
      technologies: [
        'React',
        'Typescript',
        'Zustand',
        'React Query',
        'Axios',
        'Shadcn',
        'Cloudinary',
        'Hono',
        'Node.js',
        'Prisma',
        'Express',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://social-media.sarthakgc.com.np',
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: 'Code',
          href: 'https://github.com/sarthak-gc/social-media',
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: '',
      video:
        'https://pub-83c5db439b40468498f97946200806f7.r2.dev/social-media-app-demo.mp4',
    },
  ],
} as const;
