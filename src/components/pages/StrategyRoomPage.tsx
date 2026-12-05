import { STRATEGIES } from "../../data/strategies";
import { PageShell, PageTitle } from "./PageShell";

interface Props {
  open: boolean;
  onBack: () => void;
  /** Open one brand's breakdown. */
  onSelect: (index: number) => void;
  /** The "send us your problem" card goes to Contact. */
  onContact: () => void;
}

// Strategy Room (pink): one card per brand problem we've cracked — the ask in
// their words and the real problem in one line — plus a card inviting the
// visitor to send theirs.
export function StrategyRoomPage({ open, onBack, onSelect, onContact }: Props) {
  return (
    <PageShell open={open} theme="pink" label="Strategy Room" onBack={onBack}>
      <div className="stack-head sr-head">
        <PageTitle>Strategy Room</PageTitle>
        <p className="sr-sub">Brands bring us a problem. Here's how we crack it.</p>
      </div>

      <ul className="sr-cards">
        {STRATEGIES.map((s, i) => (
          <li key={s.name}>
            <button type="button" className="sr-card" onClick={() => onSelect(i)}>
              <span className="sr-card-meta">
                <span className="sr-chip sr-label">{s.category}</span>
                <span className="sr-label">{s.place}</span>
              </span>
              <span className="sr-card-name">{s.name}</span>
              <span className="sr-card-problem">“{s.briefShort}”</span>
              <span className="sr-card-insight">
                <span className="sr-label">The real problem</span>
                Not a {s.notA} problem. A {s.realProblem} problem.
              </span>
              <span className="sr-card-open">
                <span className="sr-label">
                  {s.levers.length} levers · 1 flagship format
                </span>
                <span aria-hidden="true" className="sr-arrow">→</span>
              </span>
            </button>
          </li>
        ))}
        <li>
          <button type="button" className="sr-card sr-card--ghost" onClick={onContact}>
            <span className="sr-label">Your brand</span>
            <span className="sr-card-problem">
              Got a problem like these?
              <br />
              Send it to us.
            </span>
            <span className="sr-arrow">→ Contact</span>
          </button>
        </li>
      </ul>
    </PageShell>
  );
}
