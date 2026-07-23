export function formatCompactNumber(
  value: number,
  digits = 1
): string {
  const formatter = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: digits,
  });

  return formatter.format(value);
}