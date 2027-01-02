import type { Metadata } from "next";
import { sharePage } from "@/components/landing/share";
import DetailPage from "@/components/landing/DetailPage";
import Workspaces from "@/components/landing/Workspaces";

export const metadata: Metadata = {
  title: "The four modes at work | LexTutor",
  description: "Answer 2,972 past Bar paper parts, trace 76 topics and 657 Exam Targets with Lexa lessons in 4 styles, build drafts with 87 Process Guides and 576 Draft Lab tasks, and read Lexa’s review beside your own words.",
  alternates: { canonical: "/workspaces" },
  ...sharePage("The four modes at work | LexTutor", "Answer 2,972 past Bar paper parts, trace 76 topics and 657 Exam Targets with Lexa lessons in 4 styles, build drafts with 87 Process Guides and 576 Draft Lab tasks, and read Lexa’s review beside your own words.", "/workspaces"),
};

export default function Page() {
  return (
    <DetailPage>
      <Workspaces page />
    </DetailPage>
  );
}
