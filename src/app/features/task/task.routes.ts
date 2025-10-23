import { Routes } from "@angular/router";
import { MainLayoutComponent } from "../../layouts/main-layout/main-layout.component";
import { TaskListComponent } from "./components/task-list/task-list.component";

export const TASKS_ROUTES: Routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "list",
  },
  {
    path: "",
    component: MainLayoutComponent,
    children: [
      {
        path: "list",
        component: TaskListComponent,
      },
    ],
  },
];
