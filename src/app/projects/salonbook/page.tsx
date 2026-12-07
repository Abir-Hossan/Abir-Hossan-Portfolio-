import type { Metadata } from "next";
import EditorialCaseStudy, { type CaseStudy } from "@/components/projects/EditorialCaseStudy";
import { ExternalLink, Github } from "lucide-react";
import { featuredProject } from "@/data/projects";

const { title, category, description, liveUrl, frontendUrl, backendUrl, screenshots, technologies, additionalTechnologies } = featuredProject;
const canonical = "https://abirhossan.com/projects/salonbook";
const pageTitle = "SalonBook Case Study | Abir Hossan";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical },
  openGraph: {
    title: pageTitle,
    description,
    url: canonical,
    type: "article",
    images: [{
      url: new URL(screenshots.home.src, canonical),
      width: screenshots.home.width,
      height: screenshots.home.height,
      alt: screenshots.home.alt,
    }],
  },
};

const projectLinks = [
  { label: "Live demo", href: liveUrl, icon: ExternalLink, primary: true },
  { label: "Frontend repository", href: frontendUrl, icon: Github },
  { label: "Backend repository", href: backendUrl, icon: Github },
];

const features = [
  ["Service discovery and booking", "Browse, search, filter and sort treatments, check available slots, and submit a booking request."],
  ["Customer portal", "Customers can review appointments and payment history and manage their profile."],
  ["Appointment lifecycle", "Requests start pending. Admins confirm or cancel eligible appointments. Customers can cancel their own pending requests."],
  ["Authentication and authorization", "Better Auth manages sessions. The API checks customer or admin roles and enforces ownership for customer records."],
  ["Admin management", "The dashboard supports service management, customer management, appointment review, and transaction review."],
  ["Test-mode payments", "Stripe Checkout is available for confirmed, unpaid appointments. Signed webhook events reconcile the booking and transaction."],
] as const;

const implementation = [
  {
    title: "Frontend",
    content: "Next.js App Router and TypeScript separate public, customer, and admin routes. Shared components cover the catalogue, forms, dashboard shell, and payment status. Tailwind CSS and responsive layouts adapt the interface across screen sizes.",
    href: `${frontendUrl}/tree/main/src`,
    link: "Browse frontend source",
  },
  {
    title: "Backend",
    content: "A Node.js and Express REST API splits catalogue, appointments, users, and transactions into modules. TypeScript handles the application layer, Mongoose models persist data in MongoDB, and Better Auth sessions support server-side role and ownership checks.",
    href: `${backendUrl}/tree/main/src`,
    link: "Browse backend source",
  },
  {
    title: "Payments",
    content: "The API creates Stripe Checkout sessions in test mode for eligible bookings. On return, the customer page polls the appointment record and can retry if confirmation is still pending. Payment confirmation is based on the server record.",
    href: `${backendUrl}/blob/main/src/modules/payments/payment.routes.ts`,
    link: "Inspect payment handling",
  },
];

const workflow = [
  ["Request", "Check availability and create a pending appointment with its quoted service price."],
  ["Confirm", "The admin approves an eligible request. A confirmed, unpaid appointment becomes eligible for Checkout."],
  ["Pay in test mode", "The server uses the recorded appointment amount to create a Stripe Checkout session."],
  ["Reconcile", "A signed Stripe event triggers validation and a MongoDB transaction that records payment and updates the appointment."],
] as const;

const stackMarks = {
  "Next.js 15": "nextdotjs",
  "React 19": "react",
  TypeScript: "typescript",
  "Tailwind CSS 4": "tailwindcss",
  "Node.js": "nodedotjs",
  "Express.js": "express",
  MongoDB: "mongodb",
  Mongoose: "mongoose",
  "Better Auth": "betterauth",
  Stripe: "stripe",
};

const study: CaseStudy = {
  id: "salonbook",
  title,
  category,
  description,
  links: projectLinks,
  hero: screenshots.home,
  overview: [
    "SalonBook brings treatment discovery, appointment requests, and follow-up into one application. It serves customers choosing a treatment and salon administrators who need a consistent way to manage bookings and payments.",
    "Customers start in a public catalogue, choose a service and available time, then follow the request in their account. Salon staff manage the same workflow through a role-protected dashboard.",
  ],
  gallery: [screenshots.catalogue, screenshots.appointments],
  galleryNote: "This gallery uses the public application and demo. Admin dashboard, Stripe Checkout, and payment confirmation screenshots require authenticated test access and are unavailable here.",
  features,
  implementation,
  workflowTitle: "From appointment request to payment",
  workflow,
  workflowNote: "The server checks the webhook signature and compares the paid amount and currency against the appointment. The transaction record is keyed by Stripe session ID, so a repeated event does not create another payment record.",
  stack: [...technologies, ...additionalTechnologies].map((technology) => [technology, stackMarks[technology]]),
};

export default function SalonBookCaseStudy() {
  return <EditorialCaseStudy study={study} />;
}
