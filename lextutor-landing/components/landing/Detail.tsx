import { detailItems } from "./content";

// Where the detail went: the engine, the library and the questions each have a page of their own.
export default function Detail() {
  return (
    <section className="lx-ch-bone lx-detail" aria-label="Read further">
      <div className="lx-cols" aria-hidden="true" />
      <ul className="lx-wrap lx-detail-list">
        {detailItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
            >
              <span>
                <b>{item.title}</b>
                <em>{item.line}</em>
              </span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
