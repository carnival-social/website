import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { LEGAL_DOCUMENTS } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What personal data Carnival collects, why, and the choices you have.",
};

export default function Privacy() {
  return <LegalLayout doc={LEGAL_DOCUMENTS.privacy} />;
}
