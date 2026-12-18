import type { Metadata } from "next";
import { sharePage } from "@/components/landing/share";
import DetailPage from "@/components/landing/DetailPage";
import Engine from "@/components/landing/Engine";
import Premise from "@/components/landing/Premise";

export const metadata: Metadata = {
  title: "How Lexa checks an answer | LexTutor",
  description: "Fixed rules test what the law settles, typed decisions resolve each element and proviso, and Lexa writes the note on the learner’s own words from what they found.",
  alternates: { canonical: "/engine" },
  ...sharePage("How Lexa checks an answer | LexTutor", "Fixed rules test what the law settles, typed decisions resolve each element and proviso, and Lexa writes the note on the learner’s own words from what they found.", "/engine"),
};

export default function Page() {
  return (
    <DetailPage>
      <Engine />
      <div className="lx-ch-ember lx-grain">
        <Premise />
      </div>
    </DetailPage>
  );
}
