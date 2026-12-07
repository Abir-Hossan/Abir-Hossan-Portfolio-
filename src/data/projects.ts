export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string;
  technologies: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
}

export const studioSpace: Project = {
  id: "studiospace",
  title: "StudioSpace",
  category: "Creative Space Marketplace",
  description: "Find and book creative spaces, from photo studios to podcast rooms.",
  highlights: "Studio search and filters, booking requests, and a host dashboard for managing listings.",
  technologies: ["Next.js", "TypeScript", "Node.js", "Express", "REST API", "MongoDB"],
  image: "/images/projects/studiospace.webp",
  githubUrl: "https://github.com/Abir-Hossan/StudioSpace",
  liveUrl: "https://studio-space-sepia.vercel.app/",
};

export const projects: Project[] = [
  studioSpace,
  {
    id: "bazardor",
    title: "BazarDor",
    category: "Market Price Comparison",
    description: "Compare prices for everyday products in one place.",
    highlights: "Price comparison backed by PostgreSQL and Drizzle ORM, with account access through Better Auth.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Better Auth"],
    image: "/images/projects/bazardor.webp",
    githubUrl: "https://github.com/Abir-Hossan/BazarDor",
    liveUrl: "https://bazar-dor-chi-gold.vercel.app/",
  },
  {
    id: "fitlog",
    title: "FitLog",
    category: "Fitness Tracker",
    description: "Log workouts and review your training progress over time.",
    highlights: "Workout logging and progress tracking in a Next.js interface backed by a REST API.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    image: "/images/projects/fitlog.webp",
    githubUrl: "https://github.com/Abir-Hossan/FitLog-Project",
    liveUrl: "https://fit-log-project-ecru.vercel.app/",
  },
];

export const secondaryProjects = ["bazardor", "studiospace"].flatMap((id) =>
  projects.filter((project) => project.id === id),
);

export const featuredProject = {
  id: "salonbook",
  title: "SalonBook",
  category: "Full-Stack Salon Appointment Booking Platform",
  description:
    "A full-stack salon booking application with a public service catalogue, customer and admin portals, and Stripe Checkout in test mode.",
  liveUrl: "https://salonbook-client-ivory.vercel.app/",
  frontendUrl: "https://github.com/Abir-Hossan/SalonBook-Client",
  backendUrl: "https://github.com/Abir-Hossan/SalonBook-Server",
  technologies: ["Next.js 15", "TypeScript", "Express.js", "MongoDB", "Stripe"],
  additionalTechnologies: ["React 19", "Tailwind CSS 4", "Node.js", "Mongoose", "Better Auth"],
  highlights: [
    { title: "Service discovery & booking", description: "Search, filter, and sort services, review available times, and request an appointment." },
    { title: "Customer & admin portals", description: "Customers manage their accounts and view payment history. Admins manage services and customers and review transactions." },
    { title: "Appointment lifecycle", description: "Customers view upcoming appointments. Server-side role checks govern customer and admin operations, including confirmation and cancellation." },
    { title: "Stripe Checkout & webhooks", description: "Confirmed, unpaid bookings can use test-mode Checkout. Signed Stripe webhooks record payments and update bookings." },
  ],
  screenshots: {
    home: {
      src: "/images/projects/salonbook-live-home.jpg",
      label: "Customer-facing homepage",
      alt: "SalonBook homepage with service discovery and appointment links beside a salon interior",
      description: "The public landing page introduces the salon and routes visitors to treatments and appointments.",
      width: 1265,
      height: 712,
    },
    catalogue: {
      src: "/images/projects/salonbook-live-catalogue.jpg",
      label: "Service catalogue and browsing",
      alt: "SalonBook catalogue showing a search field, category filters, sorting and treatment cards",
      description: "Visitors can search by treatment, narrow results by category and sort the catalogue.",
      width: 1248,
      height: 700,
    },
    appointments: {
      src: "/images/projects/salonbook-live-appointments.jpg",
      label: "Appointment management demo",
      alt: "SalonBook demo appointment dashboard with status filters and an empty appointment list",
      description: "The public demo shows the appointment search, status filters and empty state using browser-local data.",
      width: 1280,
      height: 720,
    },
  },
} as const;
