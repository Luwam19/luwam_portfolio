import { Component, computed } from "@angular/core";
import { FormControl, ReactiveFormsModule, FormArray } from "@angular/forms";
import { toSignal } from "@angular/core/rxjs-interop";
import { checkPriorities } from "./priority";
@Component({
  selector: "app-priority-demo",
  imports: [ReactiveFormsModule],
  template: ` <article>
    <h2>Try inline validation</h2>
    <p>
      Give each fictional request a unique whole-number priority between 1 and
      20.
    </p>
    @for (label of labels; track label; let i = $index) {
      <label
        >{{ label
        }}<input
          type="number"
          [formControl]="rows.controls[i]"
          [attr.aria-invalid]="!!errors()[i]"
          [attr.aria-describedby]="'error-' + i"
      /></label>
      <div [id]="'error-' + i" style="color:#ffb7ab">{{ errors()[i] }}</div>
    }
    <output aria-live="polite">{{
      valid()
        ? "All three priorities are valid."
        : "Check the highlighted entries."
    }}</output>
    <button type="button" (click)="rows.reset(sample)">Reset sample</button>
  </article>`,
})
export class PriorityDemo {
  readonly labels = ["Cloud migration", "Customer portal", "Reporting upgrade"];
  readonly sample = [1, 1, 23];
  readonly rows = new FormArray(this.sample.map((n) => new FormControl(n)));
  private values = toSignal(this.rows.valueChanges, {
    initialValue: this.sample,
  });
  readonly errors = computed(() => checkPriorities(this.values()));
  readonly valid = computed(() => !this.errors().some(Boolean));
}
