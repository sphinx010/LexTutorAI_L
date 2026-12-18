import type { Metadata } from "next";
import DetailPage from "@/components/landing/DetailPage";
import Workspaces from "@/components/landing/Workspaces";

export const metadata: Metadata = {
  title: "The four modes at work | LexTutor",
  description: "Answer past Bar papers, trace a topic across every sitting, build a court process in order, and read Lexa’s review beside your own words.",
  alternates: { canonical: "/workspaces" },
};

export default function Page() {
  return (
    <DetailPage>
      <Workspaces page />
    </DetailPage>
  );
}
