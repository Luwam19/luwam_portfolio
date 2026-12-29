export type Row = {
  name: string;
  forecast: number | null;
  actual: number | null;
};
export function amount(n: unknown): n is number {
  return typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= 1e9;
}
export function parseSheet(sheet: unknown[][]): Row[] {
  const [header, ...items] = sheet;
  if (
    header?.join("|") !== "Project|Forecast|Actual" ||
    !items.length ||
    items.length > 100
  )
    throw Error("Use the sample headers and 1–100 data rows.");
  const names = new Set<string>();
  return items.map(([name, f, a, ...extra], i) => {
    if (
      typeof name !== "string" ||
      !/^\p{L}[\p{L}\p{N} .&()-]{0,59}$/u.test(name.trim()) ||
      extra.length
    )
      throw Error("Check the project name and three columns on row " + (i + 2));
    const key = name.trim().toLowerCase();
    if (names.has(key)) throw Error("Duplicate project on row " + (i + 2));
    names.add(key);
    if (!amount(f) || !amount(a))
      throw Error(
        "Row " + (i + 2) + " needs whole dollars from 0 to 1 billion.",
      );
    return { name: name.trim(), forecast: f, actual: a };
  });
}
export function total(rows: Row[]) {
  let forecast = 0,
    actual = 0;
  for (const r of rows) {
    if (!amount(r.forecast) || !amount(r.actual)) return null;
    forecast += r.forecast;
    actual += r.actual;
  }
  return { forecast, actual, variance: actual - forecast };
}
