import {
  threed,
  frontend,
  mentor,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  git,
  figma,
  arkellis,
  makeo,
  probeplus,
  wipro,
  threejs,
  nextjs,
} from "../assets";

export const about = {
  name: "Nandugokul",
  role: "I build performant, accessible web apps with React, TypeScript & Next.js",
  overview:
    "Frontend Engineer with 3+ years building production-ready, performant web applications. I take full ownership of feature delivery — from translating UI/UX designs into accessible, mobile-first code to integrating with back-end APIs with proper error handling. I've shipped work that moves real metrics: a 43% lift in lead conversions, a Next.js platform migration, and a live 3D digital twin built from the ground up.",
};

export const socialLinks = [
  {
    name: "GitHub",
    link: "https://github.com/Nandugokul",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/nandugokulkn/",
  },
  {
    name: "Email",
    link: "mailto:nandugokul.work@gmail.com",
  },
  {
    name: "Portfolio",
    link: "https://portfolio-nandugokul-k-nsprojects.vercel.app/",
  },
];

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Web Developer",
    icon: frontend,
  },
  {
    title: "3D Web Developer",
    icon: threed,
  },
  {
    title: "Performance & UX",
    icon: frontend,
  },
  {
    title: "Mentor & Code Reviews",
    icon: mentor,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: nextjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "Arkellis",
    icon: arkellis,
    iconBg: "#BADFF5",
    date: "Jan 2026 - Present",
    points: [
      "Core frontend engineer on a production 3D digital twin SaaS platform built from scratch — owned architecture decisions, component design, and continuous feature delivery.",
      "Built reusable, modular React and TypeScript components with a focus on clean code, maintainability, and in-browser performance optimisation using Three.js and WebGL.",
      "Collaborated directly with the CEO and cross-functional stakeholders to translate product requirements into sprint tasks and technical decision-making.",
      "Conducted code reviews and mentored junior developers, sharing knowledge and raising overall quality standards across the team.",
    ],
  },
  {
    title: "Frontend Engineer",
    company_name: "MakeO Healthcare Technologies (toothsi)",
    icon: makeo,
    iconBg: "#E9D5FF",
    date: "Dec 2024 - Dec 2025",
    points: [
      "Delivered a production-ready homepage revamp in React and Next.js — driving a 43% increase in traffic-to-lead conversions through responsive layout improvements and Core Web Vitals gains.",
      "Rebuilt the makeO homepage with a mobile-first approach, achieving a 29% uplift in app install-to-lead rates.",
      "Built a fully responsive, SEO-optimised offline centre locator from scratch, integrating RESTful APIs with robust error handling.",
      "Led the Next.js 14 to Next.js 15 migration, improving Core Web Vitals and reducing production build times.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Probeplus Innovative Solutions",
    icon: probeplus,
    iconBg: "#BAE6FD",
    date: "Jul 2023 - Dec 2024",
    points: [
      "Led React.js and Angular development of a full ERP system, coordinating directly with the client and growing into a team lead role managing standups and code reviews.",
      "Built a real-time healthcare monitoring platform using WebSocket and REST APIs, deployed to production in the US and India.",
      "Developed a modular, component-based React.js restaurant management system now used by international customers.",
      "Built proof-of-concept applications that directly supported new client acquisitions and technical evaluation.",
    ],
  },
  {
    title: "Frontend Developer — Emails & Campaigns",
    company_name: "Wipro",
    icon: wipro,
    iconBg: "#BADFF5",
    date: "Sep 2019 - Sep 2020",
    points: [
      "Built pixel-perfect, standards-compliant HTML5/CSS3 email templates and campaign assets for enterprise clients.",
      "Worked directly with client stakeholders to translate design briefs into clean, responsive, production-ready code.",
    ],
  },
];

const projects = [
  {
    name: "3D Digital Twin SaaS Platform",
    description:
      "A production 3D digital twin platform built from scratch at Arkellis — enabling immersive asset visualisation and real-time interaction in the browser.",
    points: [
      "Owned frontend architecture, component design, and continuous feature delivery for the company's flagship product.",
      "Built reusable React and TypeScript components optimised for in-browser performance using Three.js and WebGL.",
      "Collaborated with the CEO and stakeholders to translate product requirements into sprint tasks and technical decisions.",
      "Conducted code reviews and mentored junior developers on clean, modular component patterns.",
    ],
    tags: [
      {
        name: "React.js",
        color: "text-sky-500",
      },
      {
        name: "TypeScript",
        color: "text-blue-500",
      },
      {
        name: "Three.js",
        color: "text-gray-500",
      },
      {
        name: "WebGL",
        color: "text-green-500",
      },
    ],
  },
  {
    name: "MakeO Homepage Revamp",
    description:
      "A production-ready homepage rebuild in React and Next.js that drove measurable conversion gains through mobile-first design and Core Web Vitals optimisation.",
    points: [
      "Achieved a 43% increase in traffic-to-lead conversions through responsive layout improvements and UX refinements.",
      "Delivered a 29% uplift in app install-to-lead rates with a mobile-first rebuild.",
      "Led the Next.js 14 to Next.js 15 migration, improving loading, interactivity, and visual stability.",
      "Implemented observability and performance monitoring as part of a continuous improvement culture.",
    ],
    tags: [
      {
        name: "Next.js",
        color: "text-gray-500",
      },
      {
        name: "React.js",
        color: "text-sky-500",
      },
      {
        name: "Tailwind CSS",
        color: "text-blue-500",
      },
      {
        name: "Strapi",
        color: "text-purple-500",
      },
    ],
  },
  {
    name: "Offline Centre Locator",
    description:
      "A fully responsive, SEO-optimised centre locator built from scratch for MakeO, improving discoverability and funnel performance.",
    points: [
      "Built the locator from scratch with a mobile-first, responsive layout.",
      "Integrated RESTful APIs with robust error handling and loading states.",
      "Optimised for SEO and Core Web Vitals to improve organic discoverability.",
      "Worked closely with product and design to balance technical trade-offs and UX goals.",
    ],
    tags: [
      {
        name: "Next.js",
        color: "text-gray-500",
      },
      {
        name: "React.js",
        color: "text-sky-500",
      },
      {
        name: "REST APIs",
        color: "text-green-500",
      },
      {
        name: "SEO",
        color: "text-orange-500",
      },
    ],
  },
  {
    name: "Healthcare Monitoring Platform",
    description:
      "A real-time healthcare monitoring platform with live data streams, deployed to production in the US and India.",
    points: [
      "Built real-time data flows using WebSocket and REST APIs with proper error handling.",
      "Developed modular React components for dashboards and live monitoring views.",
      "Deployed and maintained the platform across US and India production environments.",
      "Participated in CI/CD workflows and peer code reviews to maintain engineering standards.",
    ],
    tags: [
      {
        name: "React.js",
        color: "text-sky-500",
      },
      {
        name: "WebSocket",
        color: "text-green-500",
      },
      {
        name: "TypeScript",
        color: "text-blue-500",
      },
      {
        name: "REST APIs",
        color: "text-orange-500",
      },
    ],
  },
  {
    name: "ERP System",
    description:
      "A full ERP system built with React.js and Angular, delivered on time against tight client deadlines at Probeplus.",
    points: [
      "Led frontend development coordinating directly with the client on requirements and delivery.",
      "Grew into a team lead role managing standups, sprint planning, and code reviews.",
      "Delivered modular, component-based architecture focused on reusability and maintainability.",
      "Built proof-of-concept features that supported new client acquisitions.",
    ],
    tags: [
      {
        name: "React.js",
        color: "text-sky-500",
      },
      {
        name: "Angular",
        color: "text-red-500",
      },
      {
        name: "TypeScript",
        color: "text-blue-500",
      },
    ],
  },
  {
    name: "Restaurant Management System",
    description:
      "A modular React.js restaurant management platform used by international customers, built with clean architecture and responsive design.",
    points: [
      "Developed a component-based system with a focus on reusability and clean code.",
      "Built responsive interfaces for order management, inventory, and reporting workflows.",
      "Integrated RESTful APIs with structured error handling and data flow management.",
      "Championed testable code and continuous improvement through peer code reviews.",
    ],
    tags: [
      {
        name: "React.js",
        color: "text-sky-500",
      },
      {
        name: "JavaScript",
        color: "text-yellow-500",
      },
      {
        name: "REST APIs",
        color: "text-green-500",
      },
    ],
  },
];

export { services, technologies, experiences, projects };
