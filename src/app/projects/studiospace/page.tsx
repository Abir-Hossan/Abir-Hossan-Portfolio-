import type { Metadata } from "next";
import { ExternalLink, Github } from "lucide-react";
import EditorialCaseStudy, { type CaseStudy } from "@/components/projects/EditorialCaseStudy";
import { studioSpace as project } from "@/data/projects";

const repository = project.githubUrl;
const canonical = "https://abirhossan.com/projects/studiospace";
const pageTitle = "StudioSpace Case Study | Abir Hossan";

const study: CaseStudy = {
  id: project.id,
  title: project.title,
  category: "Full-stack creative space marketplace",
  description: "StudioSpace helps creators find production-ready spaces, review rates and availability, and request bookings. Hosts manage listings and respond to requests from a dedicated dashboard.",
  links: [
    { label: "Live demo", href: project.liveUrl, icon: ExternalLink, primary: true },
    { label: "Frontend source", href: `${repository}/tree/main/client`, icon: Github },
    { label: "Backend source", href: `${repository}/tree/main/server`, icon: Github },
  ],
  hero: {
    src: "/images/projects/studiospace-live-home.jpg",
    width: 1265,
    height: 712,
    alt: "StudioSpace homepage with a recording studio and a Host Your Space call to action",
    label: "Marketplace homepage",
    description: "Two entry points serve creators looking for a space and hosts ready to list one.",
  },
  overview: [
    "A studio can look right in photos and still be a poor fit for a shoot. Creators need to check the location, facilities, hourly rate, and availability before committing. Hosts need a way to keep listings current and review requests against their schedule.",
    "StudioSpace brings those decisions into one marketplace for photo studios, film stages, podcast rooms, and other creative venues. Creators move from discovery to a booking request. Hosts publish and update listings, then decide which requests to confirm.",
  ],
  gallery: [
    {
      src: "/images/projects/studiospace-details.webp",
      width: 1440,
      height: 2391,
      alt: "Studio details page with the space gallery and booking information",
      label: "Studio details and booking",
      description: "The listing puts photos, space specifications, amenities, and the booking entry point together.",
      preview: true,
    },
    {
      src: "/images/projects/studiospace-dashboard.webp",
      width: 1440,
      height: 1825,
      alt: "StudioSpace host dashboard with listing and booking controls",
      label: "Host dashboard",
      description: "Hosts can review booking activity and manage their spaces. The screenshot shows seeded demo data.",
      preview: true,
    },
  ],
  features: [
    ["Search and filters", "Browse by category, location, and price. Search, sorting, and pagination are reflected in the URL so a filtered view can be shared."],
    ["Studio details and availability", "Review the space, facilities, and hourly rate, then check availability before submitting a request."],
    ["Creator bookings", "See an estimated total before requesting a time slot, track requests in booking history, and cancel eligible pending requests."],
    ["Host listing management", "Create and edit studios, pause listings, and manage incoming requests from the host dashboard."],
    ["Booking lifecycle", "Requests start pending. Hosts can review them and confirm eligible future bookings. Confirmed bookings progress to completed after their scheduled end."],
    ["Authentication and access", "Sign in with email and password or Google. The API verifies the session and checks roles and ownership before protected actions."],
  ],
  implementation: [
    {
      title: "Frontend",
      content: "Next.js App Router and TypeScript organize public discovery, studio detail, and dashboard routes. Tailwind CSS supports responsive layouts, and TanStack Query manages API-backed data and mutations.",
      href: `${repository}/tree/main/client`,
      link: "Browse frontend source",
    },
    {
      title: "Backend",
      content: "The Node.js and Express REST API uses TypeScript and Mongoose models backed by MongoDB. Authentication middleware verifies a JWT and looks up its session before protected routes run.",
      href: `${repository}/tree/main/server/src`,
      link: "Browse backend source",
    },
    {
      title: "Booking consistency",
      content: "The server calculates the quote and stores the rate and deposit with the request. To handle concurrent approvals, a MongoDB transaction updates the studio revision before checking for overlapping confirmed bookings.",
      href: `${repository}/blob/main/server/src/services/bookings.ts`,
      link: "Inspect booking logic",
    },
  ],
  workflowTitle: "From studio discovery to confirmed booking",
  workflow: [
    ["Discover", "Filter the catalogue, open a listing, and check availability."],
    ["Request", "Submit a time slot. The API stores a pending request and its quoted price."],
    ["Confirm", "The host reviews the request. The server checks for overlapping confirmed bookings before approval."],
    ["Complete", "The lifecycle advances an eligible confirmed booking once its scheduled end has passed."],
  ],
  workflowNote: "Pending requests can overlap while a host considers them. Approval checks against confirmed slots, and a saved quote preserves the terms of the request if the listing rate changes.",
  stack: [
    ["Next.js 16", "nextdotjs"],
    ["React 19", "react"],
    ["TypeScript", "typescript"],
    ["Tailwind CSS 4", "tailwindcss"],
    ["Node.js", "nodedotjs"],
    ["Express 5", "express"],
    ["MongoDB", "mongodb"],
    ["Mongoose", "mongoose"],
  ],
};

export const metadata: Metadata = {
  title: pageTitle,
  description: study.description,
  alternates: { canonical },
  openGraph: {
    title: pageTitle,
    description: study.description,
    url: canonical,
    type: "article",
    images: [{
      url: new URL(study.hero.src, canonical),
      width: study.hero.width,
      height: study.hero.height,
      alt: study.hero.alt,
    }],
  },
};

export default function StudioSpaceCaseStudy() {
  return <EditorialCaseStudy study={study} />;
}
