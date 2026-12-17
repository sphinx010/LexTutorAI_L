import type { ReactNode } from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import Reveals from "./Reveals";

export default function DetailPage({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav page />
      <main id="top" className="lx-detail-page">
        {children}
      </main>
      <div className="lx-ch-ember lx-grain lx-closing">
        <Footer />
      </div>
      <Reveals />
    </>
  );
}
