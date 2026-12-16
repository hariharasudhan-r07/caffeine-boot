/**
 * Centralized Configuration for caffeine-boot OS v1.0
 * ---------------------------------------------------
 * Customize personal info, GitHub username, stack, repos, vault certificates,
 * wallpapers, and social links in this single file.
 */

export const portfolioData = {
  githubUsername: 'hariharasudhan-r07',

  os: {
    name: 'CAFFEINE-BOOT OS',
    version: 'v1.0',
    kernel: 'caffeine_kernel 6.8.0-oled',
    // ~0.8s terminal boot sequence
    bootLogs: [
      { tag: 'OK', text: 'Mounting portfolio.fs...', delay: 60 },
      { tag: 'OK', text: 'Brewing caffeine_kernel...', delay: 170 },
      { tag: 'OK', text: 'Initializing OLED display driver (#FF5500)...', delay: 290 },
      { tag: 'OK', text: 'Indexing 8 OS modules: BIO, STACK, REPOS, HUBS, VAULT, GAMES, STATS, THEME', delay: 430 },
      { tag: 'OK', text: 'Restoring wallpaper engine & window manager...', delay: 560 },
      { tag: 'READY', text: 'Launching Desktop OS', delay: 680 },
    ],
  },

  profile: {
    name: 'Hariharasudhan R',
    handle: '@hariharasudhan-r07',
    title: 'CS Undergrad & Full-Stack Developer',
    availability: 'Open to Internships & Collaborations',
    location: 'India',
    university: 'B.E. Computer Science & Engineering',
    gradYear: 'Class of 2027',
    cgpa: '8.9 / 10.0',
    systemSpec: [
      { label: 'OS', value: 'CAFFEINE-BOOT v1.0' },
      { label: 'ROLE', value: 'CS Undergrad' },
      { label: 'FOCUS', value: 'Full-Stack & UI' },
      { label: 'STATUS', value: 'Open to Work' },
    ],
    bio: [
      'Computer Science undergraduate obsessed with building fast, tactile web applications, developer tools, and resilient backend architectures.',
      'I bridge low-level systems thinking with crisp visual craft — turning complex workflows into responsive, keyboard-friendly interfaces.',
    ],
    philosophy: [
      {
        title: 'Ship Fast, Measure Real',
        detail: 'Bias toward working prototypes, real telemetry, and sub-100ms interaction budgets.',
      },
      {
        title: 'Minimal Surface Area',
        detail: 'Every dependency, API route, and pixel earns its place. Clean abstractions over clever hacks.',
      },
      {
        title: 'Built in the Open',
        detail: 'Documented architectures, reproducible builds, and legible commit histories.',
      },
    ],
  },

  resume: {
    fileName: 'Hariharasudhan_R_Resume.txt',
    externalUrl: 'https://github.com/hariharasudhan-r07',
    headline: 'CS Undergrad // Full-Stack & Interactive UI Engineer',
    summary:
      'Full-stack developer specializing in React, TypeScript, Node.js, and interactive developer tooling. Experienced in building real-time web apps, REST/WebSocket backends, and high-craft UI systems.',
    education: [
      {
        degree: 'B.E. in Computer Science & Engineering',
        institution: 'Undergraduate Engineering Program',
        period: '2023 — 2027',
        details: 'Core: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks',
      },
    ],
    experience: [
      {
        role: 'Full-Stack & UI Systems Builder',
        org: 'Open Source & Personal Labs',
        period: '2024 — Present',
        points: [
          'Built caffeine-boot Desktop OS portfolio, real-time API sandboxes, and campus utility platforms.',
          'Engineered modular React + Tailwind + Framer Motion component libraries running at 60fps.',
        ],
      },
    ],
    coreStack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Python', 'Tailwind CSS', 'Docker'],
  },

  // STACK app: categorized into Languages, Frontend, Backend & DB, Tools
  skills: {
    Languages: [
      { name: 'TypeScript', tag: 'CORE', dots: 9 },
      { name: 'JavaScript (ES2024)', tag: 'CORE', dots: 9 },
      { name: 'Python', tag: 'CORE', dots: 8 },
      { name: 'C++', tag: 'DSA', dots: 8 },
      { name: 'SQL', tag: 'QUERY', dots: 8 },
      { name: 'Rust', tag: 'SYSTEMS', dots: 6 },
    ],
    Frontend: [
      { name: 'React 19', tag: 'UI', dots: 9 },
      { name: 'Next.js', tag: 'SSR', dots: 8 },
      { name: 'Tailwind CSS', tag: 'STYLE', dots: 10 },
      { name: 'Framer Motion', tag: 'MOTION', dots: 9 },
      { name: 'Vite', tag: 'BUILD', dots: 9 },
      { name: 'HTML5 / A11y', tag: 'WEB', dots: 9 },
    ],
    'Backend & DB': [
      { name: 'Node.js', tag: 'RUNTIME', dots: 9 },
      { name: 'Express / Fastify', tag: 'REST', dots: 8 },
      { name: 'FastAPI', tag: 'PYTHON', dots: 8 },
      { name: 'PostgreSQL', tag: 'RDBMS', dots: 8 },
      { name: 'Redis', tag: 'CACHE', dots: 7 },
      { name: 'Prisma / Drizzle', tag: 'ORM', dots: 8 },
    ],
    Tools: [
      { name: 'Git & GitHub', tag: 'VCS', dots: 9 },
      { name: 'Docker', tag: 'CONTAINERS', dots: 7 },
      { name: 'Linux / Bash', tag: 'SHELL', dots: 8 },
      { name: 'Figma', tag: 'DESIGN', dots: 8 },
      { name: 'Vercel / Cloudflare', tag: 'EDGE', dots: 8 },
      { name: 'Vitest / Playwright', tag: 'TEST', dots: 7 },
    ],
  },

  // REPOS app: Filterable categories -> 'Full-Stack' | 'Frontend' | 'Tools'
  projects: [
    {
      id: 'caffeine-boot',
      name: 'caffeine-boot OS',
      category: 'Frontend',
      year: '2026',
      impact: 'Full-viewport interactive Desktop OS portfolio with draggable windows & live APIs.',
      tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      demo: 'https://github.com/hariharasudhan-r07',
      github: 'https://github.com/hariharasudhan-r07',
      caseStudy: {
        problem:
          'Traditional scrolling portfolios feel static and indistinguishable, hiding UI/systems engineering craft behind generic templates.',
        solution:
          'Designed an edge-to-edge Desktop OS shell with draggable/maximizable windows, custom wallpaper engine, arcade mini-games, and live GitHub telemetry.',
        features: [
          '0.8s terminal kernel boot sequence with keyboard shortcuts',
          'Window manager supporting drag, minimize-to-dock, maximize, and Esc close',
          '5 switchable procedural wallpapers + CRT scanline mode',
        ],
      },
    },
    {
      id: 'pulse-kv',
      name: 'PulseKV Cluster UI',
      category: 'Full-Stack',
      year: '2026',
      impact: 'Distributed in-memory key-value store with WebSocket cluster node inspector.',
      tech: ['TypeScript', 'Node.js', 'React', 'WebSockets'],
      demo: 'https://github.com/hariharasudhan-r07',
      github: 'https://github.com/hariharasudhan-r07',
      caseStudy: {
        problem:
          'Debugging state replication and leader election across local distributed nodes is opaque in raw terminal logs.',
        solution:
          'Built an event-sourced Node.js replication engine paired with a live WebSocket topology graph showing heartbeat latency and failover.',
        features: [
          'Sub-15ms state broadcast across simulated cluster nodes',
          'Interactive node-kill & partition injection controls',
          'Time-travel log scrubber for election term inspection',
        ],
      },
    },
    {
      id: 'campus-sync',
      name: 'CampusSync',
      category: 'Full-Stack',
      year: '2025',
      impact: 'Real-time study room finder & peer queue serving 1,200+ campus students.',
      tech: ['Next.js', 'PostgreSQL', 'Redis', 'Prisma'],
      demo: 'https://github.com/hariharasudhan-r07',
      github: 'https://github.com/hariharasudhan-r07',
      caseStudy: {
        problem:
          'Students spent 20+ minutes daily searching across campus buildings for quiet, available study rooms.',
        solution:
          'Engineered a lightweight check-in platform with Redis-cached availability feeds and instant peer queue updates.',
        features: [
          'Live building floor heatmaps with optimistic UI mutations',
          'Automated 30-minute idle slot expiration via Redis TTL keys',
          'Mobile-first responsive layout with fast cold loads',
        ],
      },
    },
    {
      id: 'prompt-forge',
      name: 'PromptForge CLI',
      category: 'Tools',
      year: '2026',
      impact: 'Zero-config LLM prompt evaluator & latency benchmarker for terminal workflows.',
      tech: ['Python', 'FastAPI', 'SQLite', 'CLI'],
      demo: 'https://github.com/hariharasudhan-r07',
      github: 'https://github.com/hariharasudhan-r07',
      caseStudy: {
        problem:
          'Iterating on system prompts across models often lacks repeatable regression assertions and latency tracking.',
        solution:
          'Created a YAML-driven CLI runner backed by FastAPI and SQLite that diffs outputs, tracks p95 latency, and scores deterministic cases.',
        features: [
          'Parallel prompt matrix execution with token breakdown',
          'Deterministic JSON schema & regex assertion suite',
          'Local SQLite run history with side-by-side diff export',
        ],
      },
    },
    {
      id: 'termiflow',
      name: 'TermiFlow Studio',
      category: 'Tools',
      year: '2025',
      impact: 'Keyboard-first browser API sandbox with instant TypeScript & curl codegen.',
      tech: ['React', 'TypeScript', 'IndexedDB', 'Tailwind CSS'],
      demo: 'https://github.com/hariharasudhan-r07',
      github: 'https://github.com/hariharasudhan-r07',
      caseStudy: {
        problem:
          'Heavy desktop API clients consume excessive RAM and lock local endpoint testing behind account logins.',
        solution:
          'Built a local-first browser workspace storing collections in IndexedDB with keyboard shortcuts and instant snippet export.',
        features: [
          'Zero-auth offline persistence via IndexedDB',
          'Instant JSON response diffing & latency waterfall',
          'One-click TypeScript fetch & curl snippet generator',
        ],
      },
    },
    {
      id: 'mono-motion',
      name: 'MonoMotion Kit',
      category: 'Frontend',
      year: '2025',
      impact: 'Accessible tactile UI primitives & spring presets for dark-mode interfaces.',
      tech: ['React', 'Framer Motion', 'Tailwind CSS', 'Vitest'],
      demo: 'https://github.com/hariharasudhan-r07',
      github: 'https://github.com/hariharasudhan-r07',
      caseStudy: {
        problem:
          'Most component kits ignore micro-interaction physics and reduced-motion accessibility defaults.',
        solution:
          'Packaged 18 composable primitives with calibrated spring tokens and automatic prefers-reduced-motion fallbacks.',
        features: [
          'Zero-runtime CSS token architecture',
          'Full keyboard & screen-reader focus management',
          'Automated Vitest interaction test suite',
        ],
      },
    },
  ],

  // VAULT app: Achievements & Certificate Gallery
  vault: [
    {
      id: 'hack-finalist',
      type: 'ACHIEVEMENT',
      title: 'National Hackathon Finalist',
      issuer: 'Smart Campus Buildathon',
      date: '2026',
      credentialId: 'SCB-2026-FIN-09',
      summary: 'Top 5 out of 180+ teams for building CampusSync real-time occupancy & queue platform.',
      skills: ['Next.js', 'Redis', 'PostgreSQL'],
    },
    {
      id: 'aws-cloud',
      type: 'CERTIFICATE',
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services',
      date: '2025',
      credentialId: 'AWS-CP-88412',
      summary: 'Validated cloud architecture fundamentals, IAM security, EC2/S3, and serverless deployment patterns.',
      skills: ['Cloud', 'IAM', 'Serverless'],
    },
    {
      id: 'fullstack-cert',
      type: 'CERTIFICATE',
      title: 'Full-Stack Web Engineering',
      issuer: 'Meta / Coursera Specialization',
      date: '2025',
      credentialId: 'FSWE-77190-R07',
      summary: 'Completed production frontend architecture, REST APIs, database modeling, and automated UI testing.',
      skills: ['React', 'Node.js', 'SQL'],
    },
    {
      id: 'dsa-streak',
      type: 'ACHIEVEMENT',
      title: '300+ Algorithmic Problems Solved',
      issuer: 'LeetCode & Competitive Labs',
      date: '2025',
      credentialId: 'DSA-300-VERIFIED',
      summary: 'Consistent problem solving across graphs, dynamic programming, trees, and sliding-window patterns.',
      skills: ['C++', 'Python', 'Algorithms'],
    },
    {
      id: 'oss-contrib',
      type: 'ACHIEVEMENT',
      title: 'Open Source Contributor',
      issuer: 'GitHub Community',
      date: '2026',
      credentialId: 'OSS-PR-MERGED',
      summary: 'Contributed accessibility fixes, TypeScript strictness patches, and CLI docs across developer tools.',
      skills: ['TypeScript', 'Git', 'A11y'],
    },
  ],

  // Fallback GitHub data for STATS app
  github: {
    repos: 24,
    stars: 48,
    followers: 32,
    recentCommits: 42,
    streakDays: 19,
    heatmap: [
      [0, 2, 1, 0, 2, 3, 2],
      [1, 4, 2, 1, 3, 2, 0],
      [0, 2, 3, 4, 2, 2, 3],
      [1, 1, 2, 3, 4, 1, 2],
      [2, 2, 3, 1, 4, 3, 4],
    ],
    sparkline: [12, 19, 14, 28, 24, 35, 31, 42, 30, 46, 39, 54],
    fallbackRepos: [
      { name: 'caffeine-boot', language: 'JavaScript', stars: 18, forks: 4 },
      { name: 'pulse-kv', language: 'TypeScript', stars: 14, forks: 3 },
      { name: 'prompt-forge', language: 'Python', stars: 9, forks: 2 },
      { name: 'campus-sync', language: 'TypeScript', stars: 7, forks: 1 },
    ],
  },

  // THEME app: Wallpaper Engine options
  wallpapers: [
    {
      id: 'tech-grid',
      name: 'Technical Grid',
      tag: 'DEFAULT',
      description: 'Pure #050505 canvas with subtle precision engineering grid lines.',
    },
    {
      id: 'obsidian-core',
      name: 'Obsidian Core',
      tag: '3D',
      image: '/wallpapers/obsidian-core.jpg',
      description: 'Isometric dark matte blocks illuminated by an #FF5500 core.',
    },
    {
      id: 'vector-halftone',
      name: 'Vector Halftone',
      tag: 'GRAPHIC',
      image: '/wallpapers/vector-halftone.jpg',
      description: 'Minimal black geometry with orange halftone dots and vector arcs.',
    },
    {
      id: 'solar-drip',
      name: 'Solar Drip',
      tag: 'OLED',
      image: '/wallpapers/solar-drip.png',
      description: 'Glowing melting orange sun centered in pitch-black OLED space.',
    },
    {
      id: 'cube-drift',
      name: 'Cube Drift',
      tag: '3D',
      image: '/wallpapers/cube-drift.jpg',
      description: 'Floating low-poly orange cubes suspended in dark void.',
    },
    {
      id: 'amber-moon',
      name: 'Amber Moon',
      tag: 'ART',
      image: '/wallpapers/amber-moon.jpg',
      description: 'Warm sunset-orange moon illustration with dark horizon silhouettes.',
    },
    {
      id: 'cloud-horizon',
      name: 'Cloud Horizon',
      tag: 'LIGHT',
      isLight: true,
      image: '/wallpapers/cloud-horizon.png',
      description: 'Minimal alpine cloudline under soft daylight gradient.',
    },
    {
      id: 'aero-blades',
      name: 'Aero Blades',
      tag: 'LIGHT',
      isLight: true,
      image: '/wallpapers/aero-blades.jpg',
      description: 'Architectural white shards with black & amber ribbon accents.',
    },
    {
      id: 'zen-tree',
      name: 'Zen Silhouette',
      tag: 'LIGHT',
      isLight: true,
      image: '/wallpapers/zen-tree.png',
      description: 'High-contrast monochrome ink tree on clean white canvas.',
    },
    {
      id: 'frosted-cubes',
      name: 'Frosted Cubes',
      tag: 'LIGHT',
      isLight: true,
      image: '/wallpapers/frosted-cubes.png',
      description: 'Translucent matte glass cubes resting on a bright studio plane.',
    },
    {
      id: 'dot-matrix',
      name: 'Nothing Dot Matrix',
      tag: 'MINIMAL',
      description: 'Micro dot-array matrix inspired by Nothing OS hardware.',
    },
    {
      id: 'circuit-trace',
      name: 'Circuit Matrix',
      tag: 'HARDWARE',
      description: 'Subtle #FF5500 PCB corner traces with dark OLED center.',
    },
    {
      id: 'radar-hud',
      name: 'Telemetry Radar',
      tag: 'HUD',
      description: 'Concentric orbital rings and crosshair reticle background.',
    },
    {
      id: 'pure-oled',
      name: 'Pure OLED Black',
      tag: '0.00W',
      description: 'Zero-distraction pitch-black #000000 void surface.',
    },
  ],

  contact: {
    email: 'hariharasudhan.r07@caffeineboot.dev',
    github: 'https://github.com/hariharasudhan-r07',
    linkedin: 'https://linkedin.com/in/hariharasudhan-r07',
    website: 'https://github.com/hariharasudhan-r07',
    responseTime: '< 24h',
  },
};
