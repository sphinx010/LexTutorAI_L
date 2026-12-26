type Props = {
  href: string;
  children: string;
  variant?: "default" | "cream";
  size?: "md" | "sm";
  /** Words the button says for a moment, three times, before it is itself again. The link and its name never change. */
  moment?: string;
};

export function ArrowGlyph() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function Button({ href, children, variant = "default", size = "md", moment }: Props) {
  const cls = [
    "lx-btn",
    size === "sm" ? "lx-btn--sm" : "",
    variant === "cream" ? "lx-btn--cream" : "",
    moment ? "lx-btn--moment" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const labels = (
    <>
      <span className="lx-btn-label">{children}</span>
      <span className="lx-btn-label" aria-hidden="true">
        {children}
      </span>
    </>
  );
  const arrows = (
    <>
      <span className="lx-btn-arrow">
        <ArrowGlyph />
      </span>
      <span className="lx-btn-arrow lx-btn-arrow--in">
        <ArrowGlyph />
      </span>
    </>
  );

  return (
    <a href={href} className={cls}>
      <span className="lx-btn-roll">
        {moment ? <span className="lx-btn-own">{labels}</span> : labels}
        {moment && (
          <span className="lx-btn-moment" aria-hidden="true">
            {moment}
          </span>
        )}
      </span>
      <span className="lx-btn-chip" aria-hidden="true">
        {moment ? <span className="lx-btn-go">{arrows}</span> : arrows}
      </span>
    </a>
  );
}

export function TextLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="lx-tlink">
      {children}
    </a>
  );
}
