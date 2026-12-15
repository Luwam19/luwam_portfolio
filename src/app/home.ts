import { Component, signal, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Artwork } from "./artwork";
import { projects } from "./projects";
@Component({
  imports: [RouterLink, Artwork, ReactiveFormsModule],
  templateUrl: "./home.html",
  host: { "(document:keydown.escape)": "open.set(false)" },
})
export class Home {
  readonly projects = projects;
  readonly open = signal(false);
  readonly contact = inject(FormBuilder).nonNullable.group({
    sender: ["", Validators.required],
    reply: ["", [Validators.required, Validators.email]],
    message: ["", Validators.required],
  });
  draft() {
    if (this.contact.invalid) return;
    const { sender, reply, message } = this.contact.getRawValue();
    location.href =
      "mailto:luwamasmelash202@gmail.com?subject=" +
      encodeURIComponent("Portfolio inquiry from " + sender) +
      "&body=" +
      encodeURIComponent(message + "\n\n" + sender + " · " + reply);
  }
}
