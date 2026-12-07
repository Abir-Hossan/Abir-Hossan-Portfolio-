type Technology = {
  name: string;
  description: string;
  color: string;
  mark: string;
};

export const technologies = {
  next: { name: "Next.js", description: "Build full-stack React apps with App Router and server rendering.", color: "#f8f5ff", mark: "nextdotjs" },
  react: { name: "React", description: "Build component-driven interfaces with reusable state and interactions.", color: "#61dafb", mark: "react" },
  typescript: { name: "TypeScript", description: "Type component props, route inputs, and API responses.", color: "#78b5ff", mark: "typescript" },
  tailwind: { name: "Tailwind CSS", description: "Style responsive interfaces with composable utilities.", color: "#54daeb", mark: "tailwindcss" },
  javascript: { name: "JavaScript", description: "Handle browser events, asynchronous flows, and application logic.", color: "#f7df64", mark: "javascript" },
  html: { name: "HTML5", description: "Structure web pages with semantic markup.", color: "#ff9672", mark: "html5" },
  css: { name: "CSS3", description: "Build responsive layouts and accessible motion with CSS.", color: "#78bcff", mark: "css3" },
  node: { name: "Node.js", description: "Run server-side JavaScript and build web services.", color: "#8ad778", mark: "nodedotjs" },
  express: { name: "Express.js", description: "Organize API routes with middleware, validation, and error handling.", color: "#ece8f9", mark: "express" },
  rest: { name: "REST APIs", description: "Design HTTP endpoints for booking, catalogue, and account workflows.", color: "#c8b1ff", mark: "rest" },
  mongo: { name: "MongoDB", description: "Store application records and use transactions to keep related writes consistent.", color: "#70dc9c", mark: "mongodb" },
  postgres: { name: "PostgreSQL", description: "Model relational data and query it with SQL.", color: "#83bbef", mark: "postgresql" },
  drizzle: { name: "Drizzle ORM", description: "Define typed SQL schemas and queries in TypeScript.", color: "#c5f467", mark: "drizzle" },
  mongoose: { name: "Mongoose", description: "Model MongoDB documents with schemas and validation.", color: "#ff8895", mark: "mongoose" },
  betterAuth: { name: "Better Auth", description: "Manage account authentication and session flows.", color: "#e9ddff", mark: "betterauth" },
  google: { name: "Google OAuth", description: "Offer Google sign-in alongside email and password.", color: "#8ab4ff", mark: "google" },
  jwt: { name: "JSON Web Tokens", description: "Verify signed session tokens before protected API requests.", color: "#efa3ff", mark: "jsonwebtokens" },
  git: { name: "Git", description: "Track code changes and manage branches during development.", color: "#ff8b73", mark: "git" },
  github: { name: "GitHub", description: "Host source repositories and review project history.", color: "#f7eeff", mark: "github" },
  vercel: { name: "Vercel", description: "Deploy Next.js apps and manage their environments.", color: "#f8f5ff", mark: "vercel" },
} satisfies Record<string, Technology>;

export type TechnologyId = keyof typeof technologies;

type TechnologyCategory = {
  id: string;
  label: string;
  shortLabel: string;
  featured: readonly TechnologyId[];
  additional?: readonly TechnologyId[];
};

export const technologyCategories: readonly TechnologyCategory[] = [
  { id: "frontend", label: "Frontend Development", shortLabel: "Frontend", featured: ["next", "react", "typescript", "tailwind"], additional: ["javascript", "html", "css"] },
  { id: "backend", label: "Backend Development", shortLabel: "Backend", featured: ["node", "express", "rest"] },
  { id: "data", label: "Database & ORM", shortLabel: "Database & ORM", featured: ["mongo", "postgres", "drizzle", "mongoose"] },
  { id: "auth", label: "Authentication & Security", shortLabel: "Authentication", featured: ["betterAuth", "google", "jwt"] },
  { id: "tools", label: "Tools & Workflow", shortLabel: "Tools & Workflow", featured: ["git", "github", "vercel"] },
];

export const coreStack = [
  { id: "next", x: 22, y: 22 },
  { id: "react", x: 9, y: 45 },
  { id: "typescript", x: 15, y: 72 },
  { id: "tailwind", x: 32, y: 86 },
  { id: "node", x: 78, y: 22 },
  { id: "express", x: 91, y: 45 },
  { id: "mongo", x: 85, y: 72 },
  { id: "postgres", x: 68, y: 86 },
] as const satisfies readonly { id: TechnologyId; x: number; y: number }[];
