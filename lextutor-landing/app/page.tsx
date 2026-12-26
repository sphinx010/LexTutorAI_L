import Nav from "@/components/landing/Nav";
import Room from "@/components/landing/Room";
import Hero from "@/components/landing/Hero";
import Lexa from "@/components/landing/Lexa";
import Install from "@/components/landing/Install";
import Letters from "@/components/landing/Letters";
import Workspaces from "@/components/landing/Workspaces";
import Detail from "@/components/landing/Detail";
import Courses from "@/components/landing/Courses";
import Founder from "@/components/landing/Founder";
import Footer from "@/components/landing/Footer";
import Reveals from "@/components/landing/Reveals";

// The promise, then Lexa showing it, then installing, then the four modes (founder, 2026-12-26). The engine, the library and
// the questions have pages of their own.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <div className="lx-ch-ember lx-opening">
          <Room />
          <Hero />
        </div>
        <Lexa />
        <div className="lx-ch-ember lx-grain lx-install-band">
          <Install />
        </div>
        <div id="workspaces">
          <Letters />
          <Workspaces />
        </div>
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
