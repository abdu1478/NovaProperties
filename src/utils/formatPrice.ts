/** Prices are stored as numbers or as text such as "12,000,000" or "ETB 12,000,000". */
export const parsePrice = (value: number | string): number =>
  typeof value === "number" ? value : parseFloat(value.replace(/[^0-9.]/g, "")) || 0;

export const formatPrice = (value: number | string, currency = "ETB") =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(parsePrice(value));
