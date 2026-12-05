import { STRATEGIES } from "../../data/strategies";
import { PageShell, PageTitle } from "./PageShell";
import { StackView, type StackItem } from "./StackView";

// The 3D stack always shows at least this many panels. With only a few
// breakdowns so far they repeat in turn; each panel shows its brand's cover
// photo and opens its breakdown.
const MIN_PANELS = 5;
// A whole number of rounds, so the loop never puts the same brand side by side
// where it wraps (5 panels of 2 brands would put #5 next to #1).
const COUNT = Math.ceil(MIN_PANELS / STRATEGIES.length) * STRATEGIES.length;

const ITEMS: StackItem[] = Array.from({ length: COUNT }, (_, i) => {
  const s = STRATEGIES[i % STRATEGIES.length];
  return {
    title: s.name,
    meta: `${s.category}  ·  ${s.place}`,
    image: s.cover,
    focus: s.coverFocus,
  };
});

interface Props {
  open: boolean;
  onBack: () => void;
  /** Open one brand's breakdown. */
  onSelect: (index: number) => void;
}

// Strategy Room (pink): the 3D stack of glass panels (hover for the brand,
// click to open its strategy breakdown).
export function StrategyRoomPage({ open, onBack, onSelect }: Props) {
  return (
    <PageShell open={open} theme="pink" label="Strategy Room" onBack={onBack}>
      <div className="stack-wrap">
        <div className="stack-head">
          <PageTitle>Strategy Room</PageTitle>
        </div>
        <StackView items={ITEMS} onOpen={(i) => onSelect(i % STRATEGIES.length)} />
      </div>
    </PageShell>
  );
}
