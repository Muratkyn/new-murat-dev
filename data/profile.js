// All site content lives here. Update this file when the CV changes.

export const profile = {
  name: "Murat Koyun",
  role: "Full-Stack Software Engineer",
  location: "Milan, Italy",
  email: "mkoyun.dev@gmail.com",
  github: "https://github.com/Muratkyn",
  linkedin: "https://www.linkedin.com/in/murat-koyun",
  headline:
    "I build B2B SaaS products and production LLM features with TypeScript, React, Next.js, Node.js and AWS.",
  summary:
    "Three years shipping B2B SaaS web applications. I focus on performance-critical editor UIs, scalable APIs and end-to-end cloud deployment, and I enjoy turning AI capabilities into features people actually use.",
  availability: [
    "EU Long-Term Resident · no visa sponsorship needed",
    "Open to relocation",
    "1 month notice",
  ],
  lookingFor: "Full-Stack or Frontend roles in product-driven engineering teams.",
};

export const stats = [
  { value: "3 yrs", label: "building B2B SaaS" },
];

export const experience = [
  {
    company: "Voiseed",
    role: "Software Engineer (Full-Stack)",
    team: "Product",
    period: "Dec 2024 – Present",
    location: "Milan, Italy",
    highlights: [
      {
        title: "API & caching performance",
        text: "Cut network requests by ~50% by deduplicating redundant GraphQL queries and restructuring client-side caching with TanStack Query.",
      },
      {
        title: "UI rendering",
        text: "Implemented list virtualization in the audio-editing workspace, removing DOM rendering lag across hundreds of audio segments.",
      },
      {
        title: "Design system & editor UX",
        text: "Revamped the core audio-editing workspace and led the migration from Material UI to Tailwind CSS.",
      },
      {
        title: "AI features",
        text: "Shipped an in-app AI chatbot and an AI script-rewrite feature on the Google Gemini API, including prompt engineering and rate limiting across React and Node.js.",
      },
      {
        title: "Media pipeline & integrations",
        text: "Built the frontend workflow and AWS Lambda backend for YouTube URL ingestion into the AI dubbing service, plus Slack webhook and AWS SES APIs for real-time user feedback.",
      },
      {
        title: "Product & public web",
        text: "Delivered AI voice generation pipelines, project management and usage analytics, and deployed the public platform on Lambda, S3, CloudFront, DynamoDB and SES with CI/CD, Jest and Playwright E2E tests.",
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "GraphQL",
      "TanStack Query",
      "Tailwind CSS",
      "AWS",
      "DynamoDB",
      "Playwright",
    ],
  },
  {
    company: "Red Software Systems",
    role: "Frontend Software Engineer",
    team: "Consultancy & Services",
    period: "Jan 2024 – Dec 2024",
    location: "Monza, Italy",
    highlights: [
      {
        text: "Built enterprise client features in React, Next.js and Vue.js (Redux Toolkit, Redux-Saga, Pinia), fixing re-rendering bottlenecks to improve Core Web Vitals.",
      },
      {
        text: "Developed reusable component libraries in Storybook with Jest unit and integration tests, and integrated REST APIs (Swagger/OpenAPI) running on AWS ECS.",
      },
    ],
    stack: ["React", "Next.js", "Vue.js", "Redux Toolkit", "Storybook", "Jest", "AWS ECS"],
  },
  {
    company: "Plandy",
    role: "Frontend Developer Intern",
    team: "Product",
    period: "Jul 2023 – Dec 2023",
    location: "Milan, Italy",
    highlights: [
      {
        text: "Built user profile features and dynamic forms in Next.js, React and TypeScript with Zod validation and Strapi CMS content, improving SEO and initial load via code-splitting and lazy loading.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Zod", "Strapi"],
  },
];

export const featuredProject = {
  name: "Tyana",
  tagline: "AI contract & subscription assistant",
  year: "2026",
  role: "Product Engineer · team of 3 · I lead the user-facing web app",
  description:
    "Turns uploaded contracts into deadlines, costs and notice periods so users never miss a cancellation window.",
  highlights: [
    "PDF upload with per-file progress, a searchable contract vault, and a dashboard of spending, upcoming payments and deadline warnings.",
    "RAG assistant over chunked contract embeddings with cosine retrieval and grounded answers that cite their sources, built into the dashboard.",
    "Frontend hardened against XSS on top of the AI extraction pipeline.",
  ],
  stack: ["TypeScript", "Next.js", "Bun + Hono", "Python (FastAPI)", "PostgreSQL + pgvector", "OpenAI", "Vercel"],
};

export const earlierProjects = [
  {
    title: "Food App",
    description: "Food delivery app",
    stack: ["Next.js", "React", "TypeScript"],
    image: "/images/projects/1.png",
    gitUrl: "https://github.com/Muratkyn/food-app",
  },
  {
    title: "Travel Web App",
    description: "Travel booking interface",
    stack: ["React"],
    image: "/images/projects/2.png",
    gitUrl: "https://github.com/Muratkyn/Holydays-Portfolio-Project",
  },
  {
    title: "MK Shop",
    description: "E-commerce shopping app",
    stack: ["React"],
    image: "/images/projects/3.png",
    gitUrl: "https://github.com/Muratkyn/MK-Shop-Portfolio-Project",
  },
  {
    title: "Task-it",
    description: "Task management app",
    stack: ["React", "TypeScript"],
    image: "/images/projects/4.png",
    gitUrl: "https://github.com/Muratkyn/Task-it-Portfolio-Project",
  },
  {
    title: "Podmic",
    description: "Podcasting landing page",
    stack: ["Bootstrap"],
    image: "/images/projects/5.png",
    gitUrl: "https://github.com/Muratkyn/Podmic-project",
  },
];

export const skills = [
  {
    group: "Frontend",
    items: ["TypeScript", "JavaScript (ES6+)", "React", "Next.js", "Vue.js", "TanStack Query", "Redux Toolkit", "Tailwind CSS", "shadcn/ui", "Web Vitals", "List Virtualization"],
  },
  {
    group: "Backend & Cloud",
    items: ["Node.js", "Express", "GraphQL (Apollo)", "REST APIs", "PostgreSQL", "MongoDB", "DynamoDB", "Firebase", "AWS (Lambda, ECS, S3, CloudFront, SES, CDK)", "Docker", "CI/CD"],
  },
  {
    group: "AI",
    items: ["Google Gemini API", "OpenAI", "RAG / pgvector", "Prompt Engineering", "Rate Limiting", "Claude Code", "Cursor", "MCP"],
  },
  {
    group: "Testing & Tooling",
    items: ["Jest", "Vitest", "Playwright", "Storybook", "Vite", "Git", "Figma", "Strapi CMS", "Zod"],
  },
];

export const languages = [
  { name: "Turkish", level: "Native" },
  { name: "English", level: "C1" },
  { name: "Italian", level: "B2" },
  { name: "German", level: "A2" },
];

export const education = [
  {
    title: "M.Sc. International Relations",
    org: "Università degli Studi di Milano",
    period: "2019 – 2022",
  },
  {
    title: "AWS Cloud Technical Essentials",
    org: "Amazon Web Services",
    period: "Certification",
  },
];
