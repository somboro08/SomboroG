export const portfolioData = {
 
  personalInfo: {
    name: 'KOROGONE Georges Somboro',
    title: 'Développeur Full Stack & Designer',
    description: 'Passionné par la création d\'expériences digitales exceptionnelles. Je combine expertise technique et sensibilité design pour donner vie à vos projets.',
    email: 'votre.email@portfolio.com',
    phone: '+229 01 94 45 57 20',
    location: 'cotonou, Banikoara',
    avatar: '/assets/imS.jpg',
    social: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      dribbble: 'https://dribbble.com'
    }
  },
  skills: [
    { name: 'React Native', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'UI/UX Design', level: 80 },
    { name: 'Node.js', level: 75 },
    { name: 'Firebase', level: 70 },
    { name: 'Figma', level: 85 }
  ],
  projects: [
    {
      id: 1,
      title: 'Application Famille Connect',
      description: 'Une application mobile de généalogie sociale avec arbre interactif, partage de photos et gestion des relations familiales.',
      image: '/assets/project1.png',
      technologies: ['React Native', 'Firebase', 'Node.js', 'Figma'],
      category: 'Mobile App',
      link: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Plateforme E-commerce',
      description: 'Site e-commerce complet avec système de paiement, gestion de stock et interface administrateur.',
      image: '/assets/project2.png',
      technologies: ['React', 'MongoDB', 'Stripe', 'Express'],
      category: 'Web App',
      link: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Dashboard Analytics',
      description: 'Tableau de bord analytique en temps réel avec visualisation de données et rapports personnalisés.',
      image: '/assets/project3.png',
      technologies: ['Vue.js', 'D3.js', 'Python', 'PostgreSQL'],
      category: 'Web App',
      link: '#',
      featured: false
    }
  ],
  services: [
    {
      icon: 'FaMobileAlt',
      title: 'Développement Mobile',
      description: 'Applications iOS et Android natives et cross-platform avec React Native et Flutter.',
      features: ['UI/UX Design', 'Développement Frontend', 'Intégration API', 'Publication Stores']
    },
    {
      icon: 'FaCode',
      title: 'Développement Web',
      description: 'Sites web modernes et applications web progressives avec les dernières technologies.',
      features: ['React/Vue.js', 'Responsive Design', 'SEO Optimization', 'Performance']
    },
    {
      icon: 'FaPencilRuler',
      title: 'UI/UX Design',
      description: 'Design d\'interfaces utilisateur intuitives et expériences utilisateur mémorables.',
      features: ['Wireframing', 'Prototypage', 'Design System', 'User Testing']
    }
  ],
  experiences: [
    {
      period: '2022 - Présent',
      role: 'Développeur Full Stack Freelance',
      company: 'Indépendant',
      description: 'Développement d\'applications web et mobile pour divers clients. Spécialisation dans React Native et architectures cloud.',
      technologies: ['React Native', 'Node.js', 'AWS', 'Firebase']
    },
    {
      period: '2020 - 2022',
      role: 'Développeur Frontend',
      company: 'Tech Startup',
      description: 'Développement d\'interfaces utilisateur pour une plateforme SaaS. Collaboration avec l\'équipe design et backend.',
      technologies: ['React', 'TypeScript', 'GraphQL', 'Jest']
    }
  ]
};