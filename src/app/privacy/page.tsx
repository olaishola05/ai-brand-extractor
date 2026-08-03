import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getLegalDoc } from "@/content/legal";

const doc = getLegalDoc("privacy");

export const metadata: Metadata = {
  title: `${doc.title} | Brand System Builder`,
  description: "Draft privacy policy for Brand System Builder.",
};

export default function PrivacyPage() {
  return <LegalPage doc={doc} />;
}
