/**
 * Thin dividers drawn left to right (top to bottom for vertical ones).
 * A border cannot be animated, so its colour is hidden and a one-pixel bar
 * of the same colour grows in its place; `restore` puts the real border back.
 * Only cells with a single top or left line are touched (no boxes with
 * rounded corners).
 */
export function prepareLines(root: HTMLElement) {
  const bars: { el: HTMLElement; vertical: boolean }[] = [];
  const undo: (() => void)[] = [];

  for (const cell of [root, ...root.querySelectorAll<HTMLElement>("li")]) {
    const cs = getComputedStyle(cell);
    if (parseFloat(cs.borderTopLeftRadius) > 0) continue;
    if (parseFloat(cs.borderRightWidth) > 0) continue;
    if (parseFloat(cs.borderBottomWidth) > 0) continue;
    const top = parseFloat(cs.borderTopWidth);
    const left = parseFloat(cs.borderLeftWidth);
    if (!(top > 0) && !(left > 0)) continue;

    const position = cell.style.position;
    if (cs.position === "static") cell.style.position = "relative";

    const add = (vertical: boolean, color: string) => {
      const bar = document.createElement("span");
      bar.setAttribute("aria-hidden", "true");
      const s = bar.style;
      s.position = "absolute";
      s.pointerEvents = "none";
      s.background = color;
      if (vertical) {
        s.top = `-${top}px`;
        s.bottom = "0";
        s.left = `-${left}px`;
        s.width = `${left}px`;
        s.transformOrigin = "top";
      } else {
        s.top = `-${top}px`;
        s.left = `-${left}px`;
        s.right = "0";
        s.height = `${top}px`;
        s.transformOrigin = "left";
      }
      cell.appendChild(bar);
      bars.push({ el: bar, vertical });
      undo.push(() => bar.remove());
    };

    if (top > 0) {
      add(false, cs.borderTopColor);
      cell.style.borderTopColor = "transparent";
    }
    if (left > 0) {
      add(true, cs.borderLeftColor);
      cell.style.borderLeftColor = "transparent";
    }
    undo.push(() => {
      cell.style.borderTopColor = "";
      cell.style.borderLeftColor = "";
      cell.style.position = position;
    });
  }

  return {
    horizontal: bars.filter((b) => !b.vertical).map((b) => b.el),
    vertical: bars.filter((b) => b.vertical).map((b) => b.el),
    restore: () => undo.forEach((fn) => fn()),
  };
}
