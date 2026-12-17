import Nav from "@/components/landing/Nav";
import Room from "@/components/landing/Room";
import Hero from "@/components/landing/Hero";
import Install from "@/components/landing/Install";
import Proof from "@/components/landing/Proof";
import Workspaces from "@/components/landing/Workspaces";
import Detail from "@/components/landing/Detail";
import Courses from "@/components/landing/Courses";
import Founder from "@/components/landing/Founder";
import Footer from "@/components/landing/Footer";
import Reveals from "@/components/landing/Reveals";

// Product-led with install early (founder, 2026-12-17). The engine, the library and the questions have pages of their own.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <div className="lx-ch-ember lx-opening">
          <Room />
          <Hero />
          <Install />
          <Proof />
        </div>
        <Workspaces />
        <Detail />
        <Courses />
        <div className="lx-ch-ember lx-grain lx-closing">
          <Founder />
          <Footer />
        </div>
      </main>
      <Reveals />
    </>
  );
}
