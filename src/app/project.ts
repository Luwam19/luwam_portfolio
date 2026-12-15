import { Component, input, computed } from "@angular/core";
import { RouterLink } from "@angular/router";
import { projects } from "./projects";
import { PriorityDemo } from "./priority-demo";
@Component({
  imports: [RouterLink, PriorityDemo],
  templateUrl: "./project.html",
})
export class Project {
  readonly index = input.required<number>();
  readonly project = computed(() => projects[this.index()]);
  readonly next = computed(
    () => projects[(this.index() + 1) % projects.length],
  );
}
