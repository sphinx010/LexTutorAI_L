import type { Metadata } from "next";
import { sharePage } from "@/components/landing/share";
import DetailPage from "@/components/landing/DetailPage";
import Questions from "@/components/landing/Questions";
import { questionsData } from "@/components/landing/content";

export const metadata: Metadata = {
  title: "Questions and answers | LexTutor",
  description: "How LexTutor anchors a review to Nigerian law, which courses and years it covers, what is free, and how to install it on Android, iPhone or desktop.",
  alternates: { canonical: "/questions" },
  ...sharePage("Questions and answers | LexTutor", "How LexTutor anchors a review to Nigerian law, which courses and years it covers, what is free, and how to install it on Android, iPhone or desktop.", "/questions"),
};

export default function Page() {
  return (
    <DetailPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(questionsData) }} />
      <Questions />
    </DetailPage>
  );
}
