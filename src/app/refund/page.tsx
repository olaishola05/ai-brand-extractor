import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getLegalDoc } from "@/content/legal";

const doc = getLegalDoc("refund");

export const metadata: Metadata = {
  title: `${doc.title} | Brand System Builder`,
  description: "Draft refund policy for Brand System Builder digital purchases.",
};

export default function RefundPage() {
  return <LegalPage doc={doc} />;
}
