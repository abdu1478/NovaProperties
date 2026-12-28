import { describe, expect, it } from "vitest";
import { walkIn } from "../walkIn";

const window = { x: 900, y: 300, width: 100, height: 120 };
const building = { x: 700, y: 100, width: 600, height: 700 };

describe.each([
  ["a wide screen", { width: 1400, height: 800 }],
  ["a phone", { width: 390, height: 780 }],
])("walkIn on %s", (_, view) => {
  it("starts on the window and ends filling the view", () => {
    const start = walkIn(window, building, { width: 1400, height: 800 }, 0);
    expect(start.opening).toEqual(window);
    expect(start.shift).toEqual({ x: 0, y: 0 });

    const end = walkIn(window, building, view, 1);
    expect(end.opening.x).toBeCloseTo(0);
    expect(end.opening.y).toBeCloseTo(0);
    expect(end.opening.width).toBeCloseTo(view.width);
    expect(end.opening.height).toBeCloseTo(view.height);
    expect(end.photo).toEqual({ x: expect.closeTo(0), y: expect.closeTo(0), scale: expect.closeTo(1) });
  });

  it("keeps the photo covering the opening all the way", () => {
    for (let t = 0.1; t < 1; t += 0.1) {
      const { opening, photo } = walkIn(window, building, view, t);
      expect(photo.scale * view.width).toBeGreaterThanOrEqual(opening.width - 0.001);
      expect(photo.scale * view.height).toBeGreaterThanOrEqual(opening.height - 0.001);
    }
  });
});
