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
  docker: { name: "Docker", description: "Package applications and dependencies in containers.", color: "#35baf4", mark: "docker" },
  postman: { name: "Postman", description: "Send API requests and inspect responses during development.", color: "#ff835d", mark: "postman" },
  vscode: { name: "VS Code", description: "Edit, run, and debug application code.", color: "#55b8fc", mark: "visualstudiocode" },
} satisfies Record<string, Technology>;

export type TechnologyId = keyof typeof technologies;

export const technologyGroups = {
  frontend: {
    tab: "Frontend",
    heading: "Frontend Development",
    description: "Building modern, responsive and accessible UIs.",
    badges: ["next", "react", "typescript", "javascript", "tailwind", "html", "css"],
    extra: [],
  },
  backend: {
    tab: "Backend / Database",
    heading: "Backend & Database",
    description: "Developing secure APIs and managing data efficiently.",
    badges: ["node", "express", "mongo", "postgres", "drizzle", "mongoose"],
    extra: ["betterAuth", "rest", "google", "jwt"],
  },
  tools: {
    tab: "Tools & Workflow",
    heading: "Tools & Workflow",
    description: "Development, testing, version control and collaboration.",
    badges: ["git", "github", "docker", "postman", "vercel", "vscode"],
    extra: [],
  },
  deployment: {
    tab: "DevOps & Deployment",
    heading: "DevOps & Deployment",
    description: "Containerization, version control, and application deployment.",
    badges: ["docker", "vercel", "github"],
    extra: [],
  },
} as const satisfies Record<string, {
  tab: string;
  heading: string;
  description: string;
  badges: readonly TechnologyId[];
  extra: readonly TechnologyId[];
}>;

export const completeStack = [
  "next", "react", "typescript", "javascript", "tailwind", "html", "css", "node",
  "express", "mongo", "postgres", "drizzle", "mongoose", "betterAuth", "docker", "vercel",
] as const satisfies readonly TechnologyId[];

export const coreStack = [
  { id: "next", x: 31, y: 15 },
  { id: "react", x: 75, y: 19 },
  { id: "javascript", x: 53, y: 8 },
  { id: "typescript", x: 87, y: 48 },
  { id: "node", x: 74, y: 75 },
  { id: "mongo", x: 11, y: 45 },
  { id: "postgres", x: 25, y: 75 },
] as const satisfies readonly { id: TechnologyId; x: number; y: number }[];
