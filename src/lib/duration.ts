const MONTHS = [
  "jan", "feb", "mar", "apr", "may", "jun",
  "jul", "aug", "sep", "oct", "nov", "dec",
];

/** Formats "feb 2026 – june 2026" / "sep 2024 – present" as "4 mo" / "1 yr 2 mos" (singular normalised below). */
export function duration(period: string, nowMs: number): string | null {
  const [start, end] = period.split(/\s*[–-]\s+/);
  const monthOf = (value: string) =>
    MONTHS.indexOf(value.trim().slice(0, 3).toLowerCase());
  const yearOf = (value: string) => Number(value.match(/\d{4}/)?.[0] ?? 0);
  if (!start || !end || monthOf(start) < 0 || !yearOf(start)) return null;

  const now = new Date(nowMs);
  const endTotal = /present/i.test(end)
    ? now.getFullYear() * 12 + now.getMonth()
    : monthOf(end) >= 0 && yearOf(end)
      ? yearOf(end) * 12 + monthOf(end)
      : null;
  if (endTotal === null) return null;

  const total = Math.max(1, endTotal - (yearOf(start) * 12 + monthOf(start)));
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years ? `${years} yr` : "", months ? `${months} mo` : ""]
    .filter(Boolean)
    .join(" ");
}
