import {
  APP_HREF,
  FOUNDER_EMAIL,
  INSTALL_HREF,
  POSITION_PAPER_HREF,
  PRIVACY_HREF,
  TERMS_HREF,
  footerItems,
} from "./content";

const WORDMARK_LETTERS = [
  { ch: "L", gold: false },
  { ch: "e", gold: false },
  { ch: "x", gold: false },
  { ch: "T", gold: true },
  { ch: "u", gold: false },
  { ch: "t", gold: false },
  { ch: "o", gold: false },
  { ch: "r", gold: false },
];

export default function Footer() {
  return (
    <footer className="lx-foot">
      <div className="lx-wrap lx-foot-row">
        <span>© 2026 LexTutor</span>
        <nav aria-label="Footer">
          {footerItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href={POSITION_PAPER_HREF} target="_blank" rel="noopener noreferrer">
            Research Foundation
          </a>
          <a href={INSTALL_HREF}>Install</a>
          <a href={APP_HREF}>Sign in</a>
          <a href={PRIVACY_HREF}>Privacy</a>
          <a href={TERMS_HREF}>Terms</a>
        </nav>
        <a href={`mailto:${FOUNDER_EMAIL}`}>{FOUNDER_EMAIL}</a>
      </div>
      <p className="lx-wordmark" id="lxWordmark" data-seen aria-hidden="true">
        {WORDMARK_LETTERS.map((item, idx) => (
          <span key={`${item.ch}-${idx}`} className="lx-mark-mask">
            <span className={`lx-mark-letter${item.gold ? " is-gold" : ""}`}>{item.ch}</span>
          </span>
        ))}
      </p>
    </footer>
  );
}
