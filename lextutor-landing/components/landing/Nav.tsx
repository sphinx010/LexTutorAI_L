"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import { APP_HREF, HOME_HREF, INSTALL_HREF, navItems } from "./content";

export default function Nav({ page = false }: { page?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`lx-nav${scrolled || page ? " is-scrolled" : ""}`} id="lxNav">
      <div className="lx-wrap lx-nav-inner">
        <a className="lx-brand" href={page ? HOME_HREF : "#top"} aria-label="LexTutor home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/landing/art/lextutor_lt_logo_white.svg?v=2" alt="" width={22} height={22} />
          <span>
            Lex<b>Tutor</b>
          </span>
        </a>
        <nav className="lx-nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="lx-nav-end">
          <a className="lx-nav-signin" href={APP_HREF}>
            Sign in
          </a>
          <Button href={INSTALL_HREF} size="sm" moment="Start free">
            Install the app
          </Button>
        </div>
      </div>
    </header>
  );
}
