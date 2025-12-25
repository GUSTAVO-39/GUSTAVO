export interface Project {
  title: string
  description: string
  techStack: string[]
  githubUrl: string
  liveUrl?: string
  category: 'security' | 'web' | 'fullstack'
  detailedDescription?: string
  features?: string[]
}

export const projectsData: Project[] = [
  {
    title: 'NTU Exam System',
    description: 'Elevating Exam and Homework Management for NTU Students. A comprehensive platform for managing academic assessments and assignments.',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/GUSTAVO-39',
    category: 'security',
    detailedDescription: 'A full-featured exam and homework management system designed specifically for NTU students. Streamlines the entire assessment process from creation to grading.',
    features: [
      'Comprehensive exam creation and management',
      'Homework assignment tracking',
      'Student progress monitoring',
      'Automated grading system',
      'Secure authentication and authorization',
      'Real-time notifications',
      'Grade analytics and reporting'
    ]
  },
  {
    title: 'CUNEI',
    description: 'AI-Powered Tourism Platform for Mosul, Iraq. The Digital Guardian of Nineveh featuring Nineveh Lens (Heritage AR), Smart Itinerary Planning, and GPS-based location services.',
    techStack: ['Next.js', 'TypeScript', 'Google Gemini AI', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/GUSTAVO-39/CUNEI',
    liveUrl: 'https://cunei.vercel.app',
    category: 'fullstack',
    detailedDescription: 'CUNEI is a comprehensive tourism platform that combines AI, GPS, and cultural heritage preservation. Built for the ReTour Nineveh Hackathon 2025, it features live camera AR for landmark identification, personalized trip planning with cost breakdowns in IQD, and enterprise-grade security with rate limiting and DDoS protection.',
    features: [
      'Nineveh Lens (Heritage AR) - Live camera capture for landmark identification',
      'Smart Itinerary Planning with personalized trip plans based on budget and time',
      '1,085+ Places Database covering Mosul landmarks and restaurants',
      'AI Image Analysis with Google Gemini 2.5 Flash',
      'GPS Location Services using Browser Geolocation API',
      'Enterprise-Grade Security with rate limiting (30 req/minute)',
      'Bilingual support (English/Arabic)',
      'Dark mode support',
      'Mobile-responsive design'
    ]
  },
  {
    title: 'LingoLink',
    description: 'Real-time network traffic analyzer with GUI. Monitors and analyzes packets with support for various protocols and export functionality.',
    techStack: ['Python', 'Scapy', 'Tkinter', 'Wireshark'],
    githubUrl: 'https://github.com/SPeeDoA1/LingoLink',
    category: 'security',
    features: [
      'Real-time packet capture and analysis',
      'Multi-protocol support',
      'Network traffic monitoring',
      'Export functionality for analysis results'
    ]
  },
  {
    title: 'Modern Portfolio Website',
    description: 'Responsive portfolio website with dark mode, animations, and cyberpunk aesthetics. Built with modern web technologies.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/GUSTAVO-39/GUSTAVO',
    category: 'web',
    features: [
      'Glassmorphism design with modern UI/UX',
      'Dark mode with gradient accents',
      'Smooth animations using Framer Motion',
      'Mobile-first responsive design',
      'Project showcase with bento grid layout'
    ]
  },
  {
    title: 'HoneyBlock (SecureMed)',
    description: 'Blockchain-Powered Hospital Security System integrating blockchain technology, AI-driven security, and honeypot systems to protect hospital networks.',
    techStack: ['Hyperledger Fabric', 'Node.js', 'Go', 'React', 'TensorFlow', 'Python'],
    githubUrl: 'https://github.com/SPeeDoA1/HoneyBlock',
    category: 'security',
    detailedDescription: 'SecureMed is an innovative project that ensures secure healthcare data management while detecting and patching vulnerabilities in real time using blockchain, AI, and honeypot technologies.',
    features: [
      'Blockchain Integration using Hyperledger Fabric for secure data logging',
      'Honeypot System (Cowrie/MHN) to trap malicious attackers',
      'AI Vulnerability Detection with TensorFlow/PyTorch',
      'Secure Data Management with integrity and confidentiality guarantees',
      'Real-time vulnerability patching',
      'CouchDB for blockchain and MySQL for system operations'
    ]
  },
  {
    title: 'BreachTracker',
    description: 'Advanced database project with comprehensive data management, security monitoring, and breach detection capabilities.',
    techStack: ['SQL', 'Database Design', 'Backend Development', 'Security Analysis'],
    githubUrl: 'https://github.com/SPeeDoA1/DataBase-Project-NTU',
    category: 'fullstack',
    detailedDescription: 'BreachTracker is a sophisticated database management system focused on security monitoring and data integrity. Built with enterprise-grade security practices and comprehensive audit trails.',
    features: [
      'Advanced database architecture and design',
      'Security breach detection and monitoring',
      'Real-time data integrity validation',
      'Comprehensive audit logging system',
      'Admin dashboard with analytics',
      'Automated backup and recovery',
      'Query optimization and performance monitoring'
    ]
  },
]
