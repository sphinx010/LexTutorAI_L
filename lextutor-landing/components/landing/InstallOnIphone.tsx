// Installing on an iPhone, step by step, and the same steps on a phone beside them (founder, 1 January 2027: "the guide for
// installing on apple isnt clear or demonstrated too"). The steps are Apple's own (iPhone User Guide, "Turn a website into an
// app", read 1 January 2027): the menu is three dots on iOS 26 and three lines on iOS 27, and Share is inside it.

const Dots = () => (
  <svg className="ip-i" viewBox="0 0 24 24" role="img" aria-label="three dots">
    <circle cx="5" cy="12" r="2.2" />
    <circle cx="12" cy="12" r="2.2" />
    <circle cx="19" cy="12" r="2.2" />
  </svg>
);
const Lines = () => (
  <svg className="ip-i is-line" viewBox="0 0 24 24" role="img" aria-label="three lines">
    <path d="M3 5.5h18M3 12h18M3 18.5h11" />
  </svg>
);

export const IPHONE_STEPS = [
  {
    title: "Tap the menu beside the address",
    more: (
      <>
        In Safari it is <Dots /> or <Lines />. Then tap Share. No menu? Share is in the bottom bar.
      </>
    ),
  },
  { title: "Tap Add to Home Screen", more: "Scroll down the list to find it." },
  { title: "Tap Add", more: "Leave Open as Web App on." },
  { title: "Open LexTutor", more: "It is on your home screen. Continue with Google." },
];

export function IphoneSteps({ step, onStep }: { step: number; onStep: (i: number) => void }) {
  return (
    <ol className="lx-inst-beats ip-steps" aria-label="How to install on an iPhone">
      {IPHONE_STEPS.map(({ title, more }, i) => (
        <li key={title} className={`lx-inst-beat${i === step ? " on" : ""}`} aria-current={i === step ? "step" : undefined}>
          <button type="button" onClick={() => onStep(i)}>
            <span>{`0${i + 1}`}</span>
            <div>
              <b>{title}</b>
              <em>{more}</em>
            </div>
          </button>
        </li>
      ))}
    </ol>
  );
}

const Ring = () => <u className="ip-ring" />;
const Blank = ({ w }: { w: number }) => (
  <li className="is-blank">
    <s style={{ width: `${w}%` }} />
  </li>
);
const Mark = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/landing/art/lextutor-mark.png?v=2" alt="" />
);
const App = () => (
  <div className="ip-head">
    <Mark />
    <div>
      <b>LexTutor</b>
      <small>app.lextutor.online</small>
    </div>
  </div>
);

export function IphoneDemo({ step }: { step: number }) {
  const scene = (i: number) => `lx-demo-scene ip-s${i}${i === step ? " on" : ""}`;
  return (
    <div className="lx-demo-phone ip-phone" role="img" aria-label="The same steps shown on an iPhone">
      <div className="lx-demo-scr">
        <div className={scene(0)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ip-site" src="/landing/art/live-phone-signin-property.webp?v=2" alt="" />
          <div className="ip-dim" />
          <ul className="ip-menu">
            <li>
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 10.5H6a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8.5a1 1 0 0 0-1-1h-2" />
              </svg>
              <b>Share</b>
              <Ring />
            </li>
            <Blank w={62} />
            <Blank w={48} />
          </ul>
          <div className="ip-bar">
            <i>
              <svg viewBox="0 0 24 24">
                <path d="m14.5 6-6 6 6 6" />
              </svg>
            </i>
            <span>app.lextutor.online</span>
            <i className="ip-dots">
              <svg viewBox="0 0 24 24">
                <circle cx="6" cy="12" r="1.7" />
                <circle cx="12" cy="12" r="1.7" />
                <circle cx="18" cy="12" r="1.7" />
              </svg>
              <Ring />
            </i>
          </div>
        </div>

        <div className={scene(1)}>
          <div className="ip-sheet">
            <App />
            <div className="ip-rounds">
              <s />
              <s />
              <s />
              <s />
            </div>
            <ul>
              <Blank w={56} />
              <Blank w={44} />
              <li className="is-it">
                <svg viewBox="0 0 24 24">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
                <b>Add to Home Screen</b>
                <Ring />
              </li>
              <Blank w={36} />
            </ul>
          </div>
        </div>

        <div className={scene(2)}>
          <div className="ip-sheet ip-add">
            <div className="ip-top">
              <s />
              <em>
                Add
                <Ring />
              </em>
            </div>
            <App />
            <ul>
              <li>
                <b>Open as Web App</b>
                <q />
              </li>
            </ul>
          </div>
        </div>

        <div className={scene(3)}>
          <div className="ip-home">
            <div className="lx-sc2-clock">09:41</div>
            <div className="lx-sc2-grid">
              <div className="lx-sc2-ph" />
              <div className="lx-sc2-ph" />
              <div className="lx-sc2-ph" />
              <div className="lx-sc2-app">
                <div className="lx-sc2-lt">
                  <Mark />
                </div>
                <span>LexTutor</span>
                <Ring />
              </div>
              <div className="lx-sc2-ph" />
              <div className="lx-sc2-ph" />
              <div className="lx-sc2-ph" />
              <div className="lx-sc2-ph" />
            </div>
          </div>
          <div className="lx-sc2-dock" />
        </div>
      </div>
    </div>
  );
}
