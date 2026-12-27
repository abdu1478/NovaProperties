import { describe, expect, it } from "vitest";
import { formatPrice, formatPriceWithDecimals } from "../formatPrice";

// Intl puts a non-breaking space after "ETB"
const plain = (s: string) => s.replace(/\u00a0/g, " ");

describe("formatPrice", () => {
  it("formats a number as whole ETB", () => {
    expect(plain(formatPrice(2500000))).toBe("ETB 2,500,000");
  });

  it("accepts a numeric string", () => {
    expect(plain(formatPrice("1200.6"))).toBe("ETB 1,201");
  });

  it("keeps two decimals when asked", () => {
    expect(plain(formatPriceWithDecimals(99.5))).toBe("ETB 99.50");
  });
});
