/**
 * Portfolio Site Configuration
 *
 * Edit this file to customize your portfolio.
 * All content, personal info, projects, and experiences are managed here.
 */

export const siteConfig = {
  // Personal Information
  personal: {
    name: "Gustavo Luna",
    role: "Full Stack Developer",
    greeting: "Hi, I am",
    profileImage: "/profile.png",
    bio: [
      "I'm Gustavo Luna, a Full Stack Developer passionate about building products from end to end — APIs, infrastructure and interfaces that feel fast and polished. Currently based in São Paulo, Brazil.",
      "Today I'm focused on Lunai and Ulinked — an ecosystem of apps and tools under lunai.monster: an AI personal trainer, my link-in-bio hub powered by uMimic, developer tools and creative experiments.",
      "When I'm not coding, I'm exploring new technologies, contributing to open-source projects and continuously sharpening my craft.",
    ],
    areasOfInterest: [
      "Full Stack Development",
      "Frontend Development (Web)",
      "Backend Development (RESTful APIs)",
      "Database Design (PL-SQL)",
      "CI/CD (GitHub Actions)",
      "Infra (VPS Hosting, Docker, Kubernetes)",
    ],
  },

  // Contact Information
  contact: {
    email: "gustavocluna81@gmail.com",
    phone: "+55 11 99331-8133",
    location: "São Paulo, SP",
    website: "https://lunai.monster",
    linkedin: "https://linkedin.com/in/gustavocluna",
    github: "https://github.com/xyztavo",
  },

  // Languages
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "C2 Speaking, C1 Writing" },
  ],

  // Skills organized by category
  skills: {
    backend: {
      title: "Backend",
      items: [
        {
          category: "Golang",
          technologies: [
            { name: "Chi", icon: "https://cdn.simpleicons.org/go/white" },
            { name: "Fiber", icon: "https://cdn.simpleicons.org/go/white" },
            { name: "UberFX", icon: "https://cdn.simpleicons.org/uber/white" },
          ],
        },
        {
          category: "Node.js",
          technologies: [
            { name: "Elysia", icon: "https://cdn.simpleicons.org/nodedotjs/white" },
            { name: "Express", icon: "https://cdn.simpleicons.org/express/white" },
            { name: "Fastify", icon: "https://cdn.simpleicons.org/fastify/white" },
          ],
        },
      ],
    },
    frontend: {
      title: "Frontend",
      items: [
        { name: "React", icon: "https://cdn.simpleicons.org/react/white" },
        { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white" },
        { name: "Qwik", icon: "https://cdn.simpleicons.org/qwik/white" },
        { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/white" },
      ],
    },
    databases: {
      title: "Databases",
      items: [
        { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/white" },
        { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/white" },
        { name: "Turso", icon: "https://cdn.simpleicons.org/turso/white" },
        { name: "PocketBase", icon: "https://cdn.simpleicons.org/pocketbase/white" },
        { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/white" },
        { name: "Object Storage", icon: "https://cdn.simpleicons.org/amazons3/white" },
      ],
    },
    tools: {
      title: "Tools & Others",
      items: [
        { name: "Git", icon: "https://cdn.simpleicons.org/git/white" },
        { name: "CI/CD", icon: "https://cdn.simpleicons.org/githubactions/white" },
        { name: "Drizzle ORM", icon: "https://cdn.simpleicons.org/drizzle/white" },
        { name: "NestJS", icon: "https://cdn.simpleicons.org/nestjs/white" },
        { name: "SEO", icon: "https://cdn.simpleicons.org/googlesearchconsole/white" },
      ],
    },
    infrastructure: {
      title: "Infrastructure & Hosting",
      items: [
        { name: "Debian VPS", icon: "https://cdn.simpleicons.org/debian/white" },
        { name: "Docker", icon: "https://cdn.simpleicons.org/docker/white" },
        { name: "Systemd", icon: "https://cdn.simpleicons.org/systemd/white" },
        { name: "Caddy", icon: "https://cdn.simpleicons.org/caddy/white" },
        { name: "Cloudflare", icon: "https://cdn.simpleicons.org/cloudflare/white" },
      ],
    },
  },

  // Projects
  projects: [
    {
      title: "Lunai",
      description:
        "AI personal trainer that builds personalized workouts and nutrition plans, tracks your progress and takes Pix payments. Web app, Android app and API.",
      tags: ["Golang", "Next.js", "PostgreSQL", "Android", "AI"],
      liveUrl: "https://lunai.monster",
      featured: true,
    },
    {
      title: "Ulinked",
      description:
        "My link-in-bio hub and the home of everything I build: Discord presence, gallery, blog, AI chat, games hub and phone-as-controller experiments.",
      tags: ["Next.js", "TypeScript", "Tailwind", "HeroUI", "Lanyard"],
      github: "https://github.com/xyztavo/ulinked",
      liveUrl: "https://ustav.lunai.monster",
      featured: true,
    },
    {
      title: "uMimic",
      description:
        "Go API that powers Ulinked's AI chat: personalized bots via OpenRouter with message history, custom personalities and a WebSocket relay that turns your phone into a controller.",
      tags: ["Golang", "Chi", "OpenRouter", "WebSockets"],
      github: "https://github.com/xyztavo/umimic",
    },
    {
      title: "Lunar Stack",
      description:
        "Opinionated Go monolith starter: templ, Tailwind and Alpine.js on the front, SQLite/Turso, Atlas migrations and sqlc on the back. Fast builds and great DX.",
      tags: ["Golang", "templ", "Tailwind", "SQLite", "Atlas"],
      github: "https://github.com/lunai-monster/lunar-stack",
    },
    {
      title: "Chartools",
      description:
        "Two-way converter between osu!mania, Quaver and Friday Night Funkin' charts, plus YouTube to MP3 tooling — right in the browser, with no upload or installation.",
      tags: ["TypeScript", "Cloudflare Workers", "WebAssembly", "osu!mania"],
      github: "https://github.com/xyztavo/chartools",
      liveUrl: "https://chartools.lunai.monster",
    },
    {
      title: "Quaver Web",
      description:
        "A browser player for Quaver .qp mapsets in 4K and 7K, with a range-enabled asset proxy running on Cloudflare Workers.",
      tags: ["JavaScript", "Web Audio", "Cloudflare Workers"],
      github: "https://github.com/xyztavo/quaver-web",
      liveUrl: "https://quaver.lunai.monster",
    },
    {
      title: "Hypno's Lullaby Reboot",
      description:
        "Friday Night Funkin' Poképasta reboot ported to the web with Godot and WebAssembly, running at 1080p with cross-origin isolation headers.",
      tags: ["Godot", "WebAssembly", "Cloudflare Workers"],
      liveUrl: "https://hypno.lunai.monster",
    },
    {
      title: "yt-downloader",
      description:
        "Minimal browser YouTube downloader: MP4 without re-encoding and MP3, powered by yt-dlp on Pyodide and ffmpeg.wasm.",
      tags: ["TypeScript", "Pyodide", "ffmpeg.wasm", "Cloudflare"],
      github: "https://github.com/xyztavo/yt-downloader",
      liveUrl: "https://xyztavo.github.io/yt-downloader/",
    },
  ],

  // Work & Education Timeline
  experiences: [
    {
      type: "work",
      title: "Dev Fullstack Freelance",
      organization: "ServeCommand",
      location: "NY, Remote",
      period: "August 2025 - November 2025",
      description:
        "Collaborated in development as a remote freelance role on the project, developed features like slash commands and a new activity registration flow. The project is focused on corporate team and task administration.",
      tags: ["Drizzle", "PostgreSQL", "Next.js", "Local-First", "Proprietary Sync Engine"],
    },
    {
      type: "work",
      title: "Dev Fullstack Freelance",
      organization: "Car Ja",
      location: "São Paulo",
      period: "Since November 2025",
      description:
        "Developed a FullStack e-commerce platform focused on point-of-sale for car parts, with microservices payment gateway integration and RAG.",
      tags: ["Golang", "Next.js"],
    },
    {
      type: "work",
      title: "Dev Fullstack Freelance",
      organization: "Direção Positiva",
      location: "São Paulo",
      period: "Since November 2025",
      description:
        "Developed a Full-Stack application for driving instructors and students, with Google Maps API integration.",
      tags: ["React", "Golang"],
    },
    {
      type: "work",
      title: "Founder & Full Stack Developer",
      organization: "Lunai",
      location: "São Paulo",
      period: "2025 - Present",
      description:
        "Building and operating the lunai.monster ecosystem: AI fitness product, browser games, emulators and developer tools — from backend and infrastructure to polished frontends.",
      tags: ["Golang", "Next.js", "Cloudflare", "Docker", "PostgreSQL"],
    },
    {
      type: "education",
      title: "Systems Development",
      organization: "Etec Irmã Agostina",
      location: "Autódromo Interlagos, SP",
      period: "June 2023 - December 2025",
      description:
        "Studied systems analysis and development, developed full stack projects like the final graduation project (TCC) using knowledge of CI/CD, Hosting, SEO, and Web Development.",
      tags: ["TypeScript", "NestJS", "Next.js"],
    },
    {
      type: "education",
      title: "Systems Development",
      organization: "Fatec Zona Sul",
      location: "São Paulo, SP",
      period: "Since February 2026",
      description: "Started the systems analysis and development course at Fatec Zona Sul.",
      tags: [],
    },
  ],

  // Page Content
  pages: {
    home: {
      title: "Gustavo Luna",
      subtitle:
        "Full Stack Developer crafting fast, polished products — from APIs and infrastructure to interfaces that feel alive.",
      ctaText: "View My Work",
      ctaLink: "/work",
    },
    about: {
      title: "About Me",
      subtitle: "Get to know me better",
      ctaText: "Check Out My Skills",
      ctaLink: "/skills",
    },
    skills: {
      title: "My Skills",
      subtitle: "Technologies and tools I work with",
      footer: "Always learning and exploring new technologies",
      ctaText: "View My GitHub",
    },
    work: {
      title: "My Work",
      subtitle: "Original products and tools I've built and ship — from Ulinked and uMimic to Lunai and Lunar Stack.",
      ctaText: "View My Journey",
      ctaLink: "/experiences",
    },
    experiences: {
      title: "My Journey",
      subtitle: "A timeline of my professional experiences and education",
      ctaText: "Learn More About Me",
      ctaLink: "/about",
    },
  },

  // Site Metadata
  metadata: {
    title: "Gustavo Luna — Full Stack Developer",
    description:
      "Gustavo Luna is a Full Stack Developer building Lunai, Ulinked, uMimic and more under lunai.monster. Golang, TypeScript, PostgreSQL, Docker and Cloudflare.",
    author: "Gustavo Luna",
    url: "https://xyztavo.lunai.monster",
  },
};

export type SiteConfig = typeof siteConfig;
export type Project = typeof siteConfig.projects[0];
export type Experience = typeof siteConfig.experiences[0];
export type Skill = typeof siteConfig.skills.frontend.items[0];
