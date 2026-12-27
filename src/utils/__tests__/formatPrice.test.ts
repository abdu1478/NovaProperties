import { describe, expect, it } from "vitest";
import { formatPrice } from "../formatPrice";

// Intl puts a non-breaking space after "ETB"
const plain = (s: string) => s.replace(/\u00a0/g, " ");

describe("formatPrice", () => {
  it("formats a number as whole ETB", () => {
    expect(plain(formatPrice(2500000))).toBe("ETB 2,500,000");
  });

  it("accepts a numeric string", () => {
    expect(plain(formatPrice("1200.6"))).toBe("ETB 1,201");
  });

  it("accepts text with separators or a currency", () => {
    expect(plain(formatPrice("12,000,000"))).toBe("ETB 12,000,000");
    expect(plain(formatPrice("ETB 45,000"))).toBe("ETB 45,000");
  });
});
