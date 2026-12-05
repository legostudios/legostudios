import { PixelIcon } from "./PixelIcon";
import { toRects } from "../lib/pixels";

export type SquareSkip = "pink" | "sky" | "yellow" | null;

// The square in the same pixel-art style as the contact icon: stepped
// corners, black pixel outline, white highlight along the top-left edge.
const GRID = [
  ".###########.",
  "#wwwwwwwwwff#",
  "#wffffffffff#",
  "#wffffffffff#",
  "#wffffffffff#",
  "#wffffffffff#",
  "#wffffffffff#",
  "#wffffffffff#",
  "#wffffffffff#",
  "#wffffffffff#",
  "#fffffffffff#",
  "#fffffffffff#",
  ".###########.",
];
const RECTS = toRects(GRID);

interface MenuButtonProps {
  onClick: () => void;
  /** Leave this colour out of the cycle (the page background is that colour). */
  skip?: SquareSkip;
  /** "Menu" on the homepage, "Home" everywhere else. */
  label?: string;
}

// The menu button: a pixel-art square, top-left on every page, flashing through
// the brand colours (pink → sky blue → yellow). On the homepage it opens the
// menu; on every other page it takes you home.
export function MenuButton({ onClick, skip = null, label = "Menu" }: MenuButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`menu-square ${skip ? `menu-square--skip-${skip}` : ""}`}
    >
      <PixelIcon className="menu-square-box" rects={RECTS} grid={GRID.length} />
    </button>
  );
}
