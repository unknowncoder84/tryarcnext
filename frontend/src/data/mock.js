// Mock data for Arcanext website

export const heroData = {
  headline: "AI Automation Systems That Turn Leads Into Revenue",
  subheadline: "Arcanext builds intelligent automation systems that capture, nurture, and convert leads automatically.",
  heroImage: "https://images.unsplash.com/photo-1572025418633-489b46e62332",
  stats: [
    { value: "98%", label: "Automation Rate" },
    { value: "42%", label: "Average Lead Increase" },
    { value: "24/7", label: "Active Monitoring" },
    { value: "250+", label: "Businesses Automated" }
  ]
};

export const servicesData = [
  {
    id: 1,
    title: "Lead Capture Automation",
    description: "Automatically capture leads from websites, forms, and landing pages with intelligent data collection.",
    icon: "MousePointerClick",
    image: "https://images.unsplash.com/photo-1532102235608-dc8fc689c9ab",
    features: ["Website forms integration", "Lead ad automation", "Smart landing pages", "Real-time notifications"]
  },
  {
    id: 2,
    title: "AI Follow-Up Systems",
    description: "Intelligent email, SMS, and WhatsApp automation that nurtures leads without manual effort.",
    icon: "Bot",
    image: "https://images.unsplash.com/photo-1580893246395-52aead8960dc",
    features: ["Multi-channel messaging", "AI-powered responses", "Smart sequencing", "Personalized content"]
  },
  {
    id: 3,
    title: "CRM Automation",
    description: "Seamless integration with HubSpot, Salesforce, GoHighLevel, and Pipedrive for automated workflows.",
    icon: "Database",
    image: "https://images.unsplash.com/photo-1573496130103-a442a3754d0e",
    features: ["Auto data sync", "Pipeline automation", "Task assignment", "Contact management"]
  },
  {
    id: 4,
    title: "Reporting Dashboards",
    description: "Real-time KPI tracking and ROI analytics to monitor performance and growth metrics.",
    icon: "BarChart3",
    image: "https://images.unsplash.com/photo-1581092575198-f8970a271aa0",
    features: ["Custom dashboards", "Real-time analytics", "Performance metrics", "ROI tracking"]
  },
  {
    id: 5,
    title: "Custom Integrations",
    description: "Connect Stripe, Zapier, Calendly, webhooks and any business tool to create seamless workflows.",
    icon: "Puzzle",
    image: "https://images.unsplash.com/photo-1650327034581-1711a15a5430",
    features: ["API integration", "Webhook setup", "Custom workflows", "Third-party tools"]
  }
];

export const howItWorksData = [
  {
    step: 1,
    title: "Capture Leads",
    description: "Automatically collect leads from multiple sources in real-time",
    icon: "Target"
  },
  {
    step: 2,
    title: "Automate Follow-Up",
    description: "AI-powered systems nurture leads with personalized communication",
    icon: "Zap"
  },
  {
    step: 3,
    title: "Scale Revenue",
    description: "Convert more leads into customers with intelligent automation",
    icon: "TrendingUp"
  }
];

export const industriesData = [
  {
    id: 1,
    title: "Marketing Agencies",
    description: "Scale client acquisition and campaign management with intelligent automation",
    icon: "Megaphone",
    image: "https://images.unsplash.com/photo-1576272531110-2a342fe22342"
  },
  {
    id: 2,
    title: "Real Estate",
    description: "Automate property inquiries, lead scoring, and scheduling for faster deals",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1"
  },
  {
    id: 3,
    title: "SaaS Companies",
    description: "Streamline onboarding, trial management, and customer communication",
    icon: "Cloud",
    image: "https://images.unsplash.com/photo-1648611648035-805e9ae87437"
  },
  {
    id: 4,
    title: "Service Businesses",
    description: "Automate booking, follow-ups, and customer relationship management",
    icon: "Briefcase",
    image: "https://images.unsplash.com/photo-1660144425546-b07680e711d1"
  }
];

export const caseStudiesData = [
  {
    id: 1,
    company: "Elite Marketing Group",
    industry: "Marketing Agency",
    problem: "Manual lead follow-up was causing 60% of leads to go cold before first contact",
    solution: "Implemented AI-powered instant follow-up system with multi-channel automation",
    results: {
      metric1: { value: "42%", label: "Increase in booked calls" },
      metric2: { value: "35%", label: "Faster response time" },
      metric3: { value: "28%", label: "Revenue growth" }
    },
    testimonial: {
      quote: "Arcanext transformed our lead management. We're now responding instantly and booking 42% more strategy calls.",
      author: "Sarah Mitchell",
      role: "Founder, Elite Marketing Group"
    },
    image: "https://images.unsplash.com/photo-1576272531110-2a342fe22342"
  },
  {
    id: 2,
    company: "Premier Realty Partners",
    industry: "Real Estate",
    problem: "Property inquiries were lost in email chaos with no systematic follow-up process",
    solution: "Built automated inquiry system with CRM integration and intelligent lead scoring",
    results: {
      metric1: { value: "60%", label: "Better pipeline visibility" },
      metric2: { value: "45%", label: "More qualified meetings" },
      metric3: { value: "32%", label: "Faster deal closure" }
    },
    testimonial: {
      quote: "We went from chaos to clarity. Every inquiry is tracked, followed up, and converted efficiently.",
      author: "Michael Chen",
      role: "Managing Partner, Premier Realty"
    },
    image: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1"
  },
  {
    id: 3,
    company: "CloudFlow SaaS",
    industry: "SaaS Platform",
    problem: "Trial users weren't converting due to lack of timely engagement and onboarding support",
    solution: "Deployed intelligent onboarding automation with behavior-triggered follow-ups",
    results: {
      metric1: { value: "38%", label: "Trial-to-paid conversion" },
      metric2: { value: "52%", label: "User engagement increase" },
      metric3: { value: "41%", label: "Reduction in churn" }
    },
    testimonial: {
      quote: "The automated onboarding system has been a game-changer. Our conversion rates have never been higher.",
      author: "Lisa Rodriguez",
      role: "VP Growth, CloudFlow SaaS"
    },
    image: "https://images.unsplash.com/photo-1648611648035-805e9ae87437"
  }
];

export const pricingData = [
  {
    id: 1,
    name: "Starter",
    setup: 1000,
    monthly: 500,
    description: "Perfect for small businesses getting started with automation",
    features: [
      "Lead capture automation",
      "Email follow-up sequences",
      "Basic CRM integration",
      "Monthly reporting",
      "Email support"
    ],
    popular: false
  },
  {
    id: 2,
    name: "Growth",
    setup: 2500,
    monthly: 1200,
    description: "Ideal for growing businesses ready to scale operations",
    features: [
      "Everything in Starter",
      "Multi-channel automation (Email, SMS, WhatsApp)",
      "Advanced CRM workflows",
      "Custom integrations",
      "Real-time dashboards",
      "Priority support",
      "Dedicated account manager"
    ],
    popular: true
  },
  {
    id: 3,
    name: "Scale",
    setup: "Custom",
    monthly: "Custom",
    description: "Enterprise solutions for complex automation needs",
    features: [
      "Everything in Growth",
      "Unlimited integrations",
      "Custom AI workflows",
      "Advanced analytics & reporting",
      "API access",
      "24/7 premium support",
      "Quarterly strategy sessions"
    ],
    popular: false
  }
];

export const teamData = [
  {
    id: 1,
    name: "Rishi Sawant",
    role: "Senior Developer & AI Specialist",
    bio: "Expert in building intelligent automation systems with 8+ years of experience in AI and enterprise software.",
    initials: "RS",
    linkedin: "https://linkedin.com"
  },
  {
    id: 2,
    name: "Ayush Singh",
    role: "Senior Developer & AI Specialist",
    bio: "Specialized in CRM integrations and workflow automation with deep expertise in scalable system architecture.",
    initials: "AS",
    linkedin: "https://linkedin.com"
  }
];

export const solutionsData = {
  marketingAgencies: {
    title: "Marketing Agencies",
    description: "Scale your agency operations with intelligent automation",
    features: [
      {
        title: "Auto Lead Assignment",
        description: "Instantly route leads to the right team members based on custom rules",
        icon: "UserPlus"
      },
      {
        title: "Instant Follow-Ups",
        description: "Automated multi-channel responses within seconds of lead capture",
        icon: "Send"
      },
      {
        title: "Campaign Dashboards",
        description: "Real-time visibility into campaign performance and ROI metrics",
        icon: "BarChart"
      }
    ],
    image: "https://images.unsplash.com/photo-1576272531110-2a342fe22342"
  },
  realEstate: {
    title: "Real Estate",
    description: "Transform property inquiries into closed deals faster",
    features: [
      {
        title: "Property Inquiry Automation",
        description: "Automatically capture and respond to property inquiries across all channels",
        icon: "Home"
      },
      {
        title: "Lead Scoring",
        description: "AI-powered qualification to prioritize your hottest prospects",
        icon: "Star"
      },
      {
        title: "Scheduling Automation",
        description: "Seamless viewing appointments with automated calendar management",
        icon: "Calendar"
      }
    ],
    image: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1"
  }
};
