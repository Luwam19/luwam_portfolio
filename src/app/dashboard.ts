import { Component, computed, signal } from "@angular/core";
import { CurrencyPipe } from "@angular/common";
import { RouterLink } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { Row, amount, total, parseSheet } from "./finance";
const sample: Row[] = [
  { name: "Cloud migration", forecast: 80000, actual: 67000 },
  { name: "Digital onboarding", forecast: 45000, actual: 52000 },
  { name: "Reporting", forecast: 32000, actual: 32000 },
];
@Component({
  imports: [RouterLink, CurrencyPipe, FormsModule],
  templateUrl: "./dashboard.html",
})
export class Dashboard {
  rows = signal(sample);
  filter = signal(false);
  message = signal("");
  busy = signal(false);
  amount = amount;
  fields = ["forecast", "actual"] as const;
  visible = computed(() =>
    this.rows().filter(
      (r) =>
        !this.filter() ||
        !amount(r.actual) ||
        !amount(r.forecast) ||
        r.actual < r.forecast,
    ),
  );
  summary = computed(() => total(this.visible()));
  max = computed(() =>
    Math.max(
      1,
      ...this.visible().flatMap((r) => [r.forecast || 0, r.actual || 0]),
    ),
  );
  edit(row: Row, key: "forecast" | "actual", n: number | null) {
    this.rows.update((rows) =>
      rows.map((r) => (r === row ? { ...r, [key]: n } : r)),
    );
    this.message.set("");
  }
  reset() {
    this.rows.set(sample);
    this.filter.set(false);
    this.message.set("Sample restored.");
  }
  async upload(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;
    this.busy.set(true);
    try {
      if (!/\.xlsx$/i.test(file.name) || file.size > 500000)
        throw Error("Select an .xlsx file under 500 KB.");
      const read = (await import("read-excel-file")).default;
      const sheet = await read(file).catch(() => {
        throw Error("Unable to read workbook. Try the sample file.");
      });
      const rows = parseSheet(sheet);
      this.rows.set(rows);
      this.filter.set(false);
      this.message.set("Imported " + rows.length + " projects.");
    } catch (e) {
      this.message.set((e as Error).message + " Previous data retained.");
    } finally {
      this.busy.set(false);
      input.value = "";
    }
  }
  export() {
    if (!this.summary() || !this.visible().length) return;
    const csv = [
      "Project,Forecast,Actual,Variance",
      ...this.visible().map((r) =>
        [r.name, r.forecast, r.actual, r.actual! - r.forecast!].join(","),
      ),
    ].join("\r\n");
    const a = document.createElement("a");
    a.download = "investment-report.csv";
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
}
