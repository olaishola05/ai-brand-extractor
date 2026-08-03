import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getLegalDoc } from "@/content/legal";

const doc = getLegalDoc("terms");

export const metadata: Metadata = {
  title: `${doc.title} | Brand System Builder`,
  description: "Draft terms of service for Brand System Builder.",
};

export default function TermsPage() {
  return <LegalPage doc={doc} />;
}
