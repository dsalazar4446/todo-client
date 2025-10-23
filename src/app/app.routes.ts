import { Routes } from "@angular/router";
import { GuestGuard } from "./core/guards/guest.guard";
import { AuthGuard } from "./core/guards/auth.guard";

export const APP_ROUTES: Routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "auth",
  },
  {
    path: "auth",
    canActivate: [GuestGuard],
    loadChildren: () =>
      import("./features/auth/auth.routes").then((m) => m.AUTH_ROUTES),
  },
  {
    path: "tasks",
    canActivate: [AuthGuard],
    loadChildren: () =>
      import("./features/task/task.routes").then((m) => m.TASKS_ROUTES),
  },
];
