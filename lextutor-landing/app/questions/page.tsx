import type { Metadata } from "next";
import { sharePage } from "@/components/landing/share";
import DetailPage from "@/components/landing/DetailPage";
import Questions from "@/components/landing/Questions";
import { questionsData } from "@/components/landing/content";

export const metadata: Metadata = {
  title: "Questions and answers | LexTutor",
  description: "How LexTutor teaches all 76 syllabus topics, grades written answers and 576 Draft Lab exercises against 95 Nigerian enactments and 416 verified cases, Founding Cohort pricing (₦7,500), and installation on iPhone, Android, or desktop.",
  alternates: { canonical: "/questions" },
  ...sharePage("Questions and answers | LexTutor", "How LexTutor teaches all 76 syllabus topics, grades written answers and 576 Draft Lab exercises against 95 Nigerian enactments and 416 verified cases, Founding Cohort pricing (₦7,500), and installation on iPhone, Android, or desktop.", "/questions"),
};

export default function Page() {
  return (
    <DetailPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(questionsData) }} />
      <Questions />
    </DetailPage>
  );
}
