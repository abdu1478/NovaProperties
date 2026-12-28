export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

const centreOf = (box: Box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

/**
 * Walking up to a window until it fills the view. `t` runs from 0, standing in the
 * street, to 1, inside. Size grows by a constant factor, as it does when you approach something.
 */
export const walkIn = (window: Box, building: Box, view: Pick<Box, "width" | "height">, t: number) => {
  const full = Math.max(view.width / window.width, view.height / window.height);
  const scale = full ** t;
  // The window drifts to the middle of the view as fast as it grows.
  const u = full === 1 ? t : (scale - 1) / (full - 1);
  const from = centreOf(window);
  const to = { x: from.x + (view.width / 2 - from.x) * u, y: from.y + (view.height / 2 - from.y) * u };

  const left = Math.max(0, to.x - (window.width * scale) / 2);
  const top = Math.max(0, to.y - (window.height * scale) / 2);
  const opening: Box = {
    x: left,
    y: top,
    width: Math.min(view.width, to.x + (window.width * scale) / 2) - left,
    height: Math.min(view.height, to.y + (window.height * scale) / 2) - top,
  };
  const middle = centreOf(opening);

  return {
    scale,
    /** Moves the building, scaled from its top left corner, so its window stays under the opening. */
    shift: { x: to.x - building.x - scale * (from.x - building.x), y: to.y - building.y - scale * (from.y - building.y) },
    /** The part of the window that is in view. */
    opening,
    /** Fits a photo the size of the view over the opening. */
    photo: {
      x: middle.x - view.width / 2,
      y: middle.y - view.height / 2,
      scale: Math.max(opening.width / view.width, opening.height / view.height),
    },
  };
};
