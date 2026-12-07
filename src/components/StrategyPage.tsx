import { useRef, type CSSProperties, type ReactNode } from "react";
import { STRATEGIES, type Lever } from "../data/strategies";
import { PageShell } from "./pages/PageShell";

const pad = (n: number) => String(n).padStart(2, "0");
const STEPS = ["Brief", "Real problem", "Our approach", "Moves", "Flagship", "Outcome"];
const TONES = ["pink", "sky", "yellow"] as const;

interface Props {
  /** The breakdown to show, or null when closed. */
  index: number | null;
  onBack: () => void;
  onContact: () => void;
}

function Step({ n, title, tone, children }: { n: number; title: string; tone?: string; children: ReactNode }) {
  return (
    <section className={`sr-step ${tone ? `sr-step--${tone}` : ""}`}>
      <h2 className="sr-step-head">
        <span>{pad(n)}</span> <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

// "[words]" in the brief are highlighted.
function Highlighted({ text }: { text: string }) {
  const parts = text.split(/\[(.+?)\]/);
  return <>{parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p))}</>;
}

function Move({ lever }: { lever: Lever }) {
  const m = lever.move;
  if (m.kind === "tiers") {
    return (
      <ol className="sr-tiers">
        {m.tiers.map((t) => (
          <li key={t.title}>
            <i aria-hidden="true" />
            <span>
              <b className="sr-label">{t.title}</b>
              {t.detail}
            </span>
          </li>
        ))}
      </ol>
    );
  }
  if (m.kind === "beforeAfter") {
    return (
      <div className="sr-ba">
        <div className="sr-ba-before sr-label">{m.before}</div>
        <div className="sr-ba-after sr-label">{m.after}</div>
      </div>
    );
  }
  return (
    <>
      <p className="sr-move-intro">{m.intro}</p>
      <div className="sr-signals">
        {m.signals.map((s) => (
          <span key={s} className="sr-label">
            {s}
          </span>
        ))}
      </div>
    </>
  );
}

// One brand's strategy breakdown, in six quick steps: the brief, the real
// problem, the three levers, our moves (with the references behind them),
// the flagship format, and the shift it makes.
export function StrategyPage({ index, onBack, onContact }: Props) {
  // Keep showing the last breakdown while the page animates out.
  const last = useRef(0);
  if (index !== null) last.current = index;
  const s = STRATEGIES[last.current];

  return (
    <PageShell open={index !== null} theme="white" layer="detail" label={s.name} onBack={onBack} scrollKey={last.current}>
      {/* Trial: editorial layout on the first breakdown only. */}
      <div className={`sr-detail ${last.current === 0 ? "sr-detail--editorial" : ""}`}>
        <header className="sr-cover">
          <p className="sr-label sr-kicker">Strategy breakdown</p>
          <h1 className="sr-cover-name">{s.name}</h1>
          <div className="sr-tags">
            {[s.category, s.place, s.job].map((t) => (
              <span key={t} className="sr-chip sr-label">
                {t}
              </span>
            ))}
          </div>
          <ol className="sr-path sr-label">
            {STEPS.map((t, i) => (i === 4 && s.flagship.step ? s.flagship.step.short : t)).map((t, i) => (
              <li key={t}>
                {pad(i + 1)} {t}
              </li>
            ))}
          </ol>
        </header>

        <Step n={1} title="The brief">
          <p className="sr-quote">
            “<Highlighted text={s.brief} />”
          </p>
        </Step>

        <Step n={2} title="The real problem" tone="yellow">
          <p className="sr-verdict">
            Not a <s>{s.notA}</s> problem. A {s.realProblem} problem.
          </p>
          {s.insight && <p className="sr-insight">{s.insight}</p>}
          <div className="sr-split">
            <div className="sr-side">
              <h3 className="sr-label">{s.offline.title}</h3>
              <ul>
                {s.offline.items.map((t) => (
                  <li key={t}>
                    <span className="sr-tick" aria-hidden="true">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="sr-split-arrow" aria-hidden="true">→</div>
            <div className="sr-side">
              <h3 className="sr-label">{s.online.title}</h3>
              <ul>
                {s.online.items.map((t) => (
                  <li key={t}>
                    <span className="sr-cross" aria-hidden="true">✕</span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="sr-note">{s.online.note}</p>
            </div>
          </div>
          {s.challenges?.length ? (
            <div className="sr-challenges">
              <h3 className="sr-label">Why it’s harder than it looks</h3>
              <ol>
                {s.challenges.map((c, i) => (
                  <li key={c.issue}>
                    <span className="sr-ch-n">{pad(i + 1)}</span>
                    <b>{c.issue}</b>
                    <p>{c.why}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </Step>

        <Step n={3} title={`Our approach: ${s.levers.length === 3 ? "three" : s.levers.length} levers`}>
          <ol className="sr-levers">
            {s.levers.map((l, i) => (
              <li key={l.name} className={`sr-lever sr-tone--${TONES[i % 3]}`}>
                <span className="sr-lever-n">{i + 1}</span>
                <span className="sr-label">{l.name}</span>
                <p>{l.job}</p>
              </li>
            ))}
          </ol>
        </Step>

        <Step n={4} title="The moves">
          {s.levers.map((l, i) => (
            <article key={l.name} className="sr-move">
              <div className={`sr-move-who sr-tone--${TONES[i % 3]}`}>
                <span className="sr-move-name">{l.name}</span>
                <span className="sr-label">Lever {i + 1}</span>
              </div>
              <div>
                <h4 className="sr-label">Usually</h4>
                <p className="sr-usually">{l.usually}</p>
              </div>
              <div>
                <h4 className="sr-label">Our move</h4>
                <Move lever={l} />
              </div>
              <div className="sr-gets">
                <h4 className="sr-label">Gets you</h4>
                <p>{l.gets}</p>
              </div>
              {l.why || l.examples ? (
                <div className="sr-why">
                  {l.why && (
                    <div>
                      <h4 className="sr-label">Why we proposed it</h4>
                      <p>{l.why}</p>
                    </div>
                  )}
                  {l.examples && (
                    <div>
                      <h4 className="sr-label">{l.examples.label}</h4>
                      <ul className="sr-examples">
                        {l.examples.items.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : null}
              {l.refs?.length ? (
              <div className="sr-refs">
                <h4 className="sr-label">What shaped our thinking · {l.refsCaption}</h4>
                <div className="sr-ref-row">
                  {l.refs.map((r) => (
                    <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" aria-label="Open the reference post on Instagram">
                      <img src={r.image} alt="" loading="lazy" decoding="async" draggable={false} />
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
              ) : null}
            </article>
          ))}
        </Step>

        <Step n={5} title={s.flagship.step?.title ?? "Flagship format"} tone="black">
          <p className="sr-fmt">{s.flagship.name}</p>
          <p className="sr-what">{s.flagship.what}</p>
          <ol className="sr-timeline" style={{ "--n": s.flagship.timeline.length } as CSSProperties}>
            {s.flagship.timeline.map((t) => (
              <li key={t.time} className={t.highlight ? "is-key" : ""}>
                <span className="sr-time">{t.time}</span>
                <p>{t.moment}</p>
              </li>
            ))}
          </ol>
          {s.flagship.timeline.some((t) => t.goal || t.focus || t.why) && (
            <div className="sr-phases" style={{ "--n": s.flagship.timeline.length } as CSSProperties}>
              {s.flagship.timeline.map((t) => (
                <article key={t.time} className={`sr-phase ${t.highlight ? "is-key" : ""}`}>
                  <span className="sr-time">{t.time}</span>
                  <p className="sr-phase-title">{t.moment}</p>
                  {t.goal && (
                    <div>
                      <h4 className="sr-label">Goal</h4>
                      <p>{t.goal}</p>
                    </div>
                  )}
                  {t.focus?.length ? (
                    <div>
                      <h4 className="sr-label">Focus</h4>
                      <ul className="sr-phase-focus">
                        {t.focus.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {t.why && (
                    <div>
                      <h4 className="sr-label">Why</h4>
                      <p>{t.why}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
          {s.flagship.titleCard && (
            <div className="sr-titlecard">
              <span className="sr-label">{s.flagship.titleCardLabel}</span>
              <span className="sr-titlecard-line">{s.flagship.titleCard}</span>
            </div>
          )}
        </Step>

        <Step n={6} title="The shift" tone="sky">
          {s.outcomes?.length ? (
            <div className="sr-outcomes">
              <h3 className="sr-label">What it sets up</h3>
              <ul>
                {s.outcomes.map((o) => (
                  <li key={o.title}>
                    <b>{o.title}</b>
                    <p>{o.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="sr-shift">
            <div className="sr-shift-from">
              <s>{s.shift.from}</s>
            </div>
            <div className="sr-split-arrow" aria-hidden="true">→</div>
            <div className="sr-shift-to">{s.shift.to}</div>
          </div>
          <div className="sr-cta">
            <span className="sr-cta-q">Got a problem like this?</span>
            <button type="button" className="sr-btn" onClick={onContact}>
              Send it to us →
            </button>
          </div>
        </Step>
      </div>
    </PageShell>
  );
}
