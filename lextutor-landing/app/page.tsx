import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import Premise from "@/components/landing/Premise";
import Workspaces from "@/components/landing/Workspaces";
import Engine from "@/components/landing/Engine";
import Courses from "@/components/landing/Courses";
import Library from "@/components/landing/Library";
import Founder from "@/components/landing/Founder";
import Reveals from "@/components/landing/Reveals";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <div className="lx-ch-ember lx-grain">
          <Hero />
          <Premise />
        </div>
        <Workspaces />
        <Engine />
        <Courses />
        <Library />
        <Founder />
      </main>
      <Reveals />
    </>
  );
}
