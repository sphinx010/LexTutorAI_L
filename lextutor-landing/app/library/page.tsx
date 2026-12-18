import type { Metadata } from "next";
import { sharePage } from "@/components/landing/share";
import DetailPage from "@/components/landing/DetailPage";
import Library from "@/components/landing/Library";

export const metadata: Metadata = {
  title: "The law Lexa reads | LexTutor",
  description: "The 79 Nigerian statutes, Rules of Court and practice regulations LexTutor holds in full, and the 415 cases read in the judgment or law report.",
  alternates: { canonical: "/library" },
  ...sharePage("The law Lexa reads | LexTutor", "The 79 Nigerian statutes, Rules of Court and practice regulations LexTutor holds in full, and the 415 cases read in the judgment or law report.", "/library"),
};

export default function Page() {
  return (
    <DetailPage>
      <Library />
    </DetailPage>
  );
}
