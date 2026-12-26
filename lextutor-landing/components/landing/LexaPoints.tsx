import { lexaPoints } from "./content";

const Chevron = () => (
  <svg className="lxp-chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

// The app's Lexa Points, its own page and type (shared/lexa-insights in the app): the authorities a learner keeps leaving
// out, one of them open. The rows are the same height open or shut in turn, so nothing under them moves.
export default function LexaPoints({ open, onOpen }: { open: number; onOpen: (i: number) => void }) {
  return (
    <div className="lxp" id="lxpEmbed">
      <p className="lxp-top">Corporate Law Practice</p>
      <h4 className="lxp-h">
        Authorities you keep leaving out <span>{lexaPoints.length}</span>
      </h4>
      <ol className="lxp-list">
        {lexaPoints.map((item, i) => (
          <li key={item.pinpoint} className={i === open ? "is-open" : undefined}>
            <button type="button" className="lxp-row" aria-expanded={i === open} onClick={() => onOpen(i)}>
              <span className="lxp-what">
                <strong>{item.pinpoint}</strong>
                <small>Companies and Allied Matters Act 2020</small>
                <span className="lxp-area">Needed in {item.area}</span>
              </span>
              <span className="lxp-fact">
                <span>
                  Cited in {item.cited} of {item.needed}
                </span>
                <span>Last left out {item.missed}</span>
              </span>
              <Chevron />
            </button>
            <div className="lxp-fold" aria-hidden={i !== open}>
              <div className="lxp-body">
                <p className="lxp-label">What it holds</p>
                <p className="lxp-prop">{item.holds}</p>
                <p className="lxp-label">Where it was needed</p>
                <ul className="lxp-answers">
                  {item.answers.map((answer) => (
                    <li key={answer.what}>
                      <span>{answer.when}</span>
                      <strong>{answer.what}</strong>
                      <em className={answer.cited ? "is-cited" : undefined}>{answer.cited ? "Cited" : "Left out"}</em>
                    </li>
                  ))}
                </ul>
                <p className="lxp-go">
                  Practise it on a question you haven’t tried <Chevron />
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
