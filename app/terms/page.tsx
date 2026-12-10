import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { LEGAL_DOCUMENTS } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of the Carnival app.",
};

export default function Terms() {
  return <LegalLayout doc={LEGAL_DOCUMENTS.terms} />;
}
