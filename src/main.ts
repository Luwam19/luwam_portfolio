import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import {
  provideRouter,
  RouterOutlet,
  withInMemoryScrolling,
  withComponentInputBinding,
} from "@angular/router";
import { Home } from "./app/home";
import { projects } from "./app/projects";

@Component({
  selector: "app-root",
  imports: [RouterOutlet],
  template: "<router-outlet />",
})
class App {}
bootstrapApplication(App, {
  providers: [
    provideRouter(
      [
        {
          path: "",
          component: Home,
          title: "Luwam Asmelash | Senior Angular UI Developer",
        },
        {
          path: "dashboard",
          title: "Investment dashboard | Luwam Asmelash",
          loadComponent: () =>
            import("./app/dashboard").then((m) => m.Dashboard),
        },
        ...projects.map((project, index) => ({
          path: "projects/" + project.slug,
          data: { index },
          title: project.title + " | Luwam Asmelash",
          loadComponent: () => import("./app/project").then((m) => m.Project),
        })),
        { path: "**", redirectTo: "" },
      ],
      withComponentInputBinding(),
      withInMemoryScrolling({
        anchorScrolling: "enabled",
        scrollPositionRestoration: "enabled",
      }),
    ),
  ],
}).catch(console.error);
