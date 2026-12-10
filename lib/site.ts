import { LEGAL_COMPANY_NAME, LEGAL_CONTACT_EMAIL } from "@/content/legal";

export const SITE = {
  name: "Carnival",
  tagline: "Spin the Wheel, meet someone nearby",
  description:
    "Carnival is a location-based dating app. The Wheel opens daily for a short window and pairs you with someone nearby. Lock to match, then chat.",
  // Set NEXT_PUBLIC_SITE_URL in production (used for sitemap and Open Graph).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://carnival.example.com",
  company: LEGAL_COMPANY_NAME,
  email: LEGAL_CONTACT_EMAIL,
  grievance: "Grievance officer (India): Bharat Rajpal, bharat@anupamatech.com",
  // Replace with the real store links once the listings exist.
  appStoreUrl: "#",
  playStoreUrl: "#",
};

export const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#safety", label: "Safety" },
  { href: "/support", label: "Support" },
];
