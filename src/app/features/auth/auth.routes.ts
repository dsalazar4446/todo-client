import { Routes } from "@angular/router";
import { LoginComponent } from "./components/login/login.component";
import { AuthLayoutComponent } from "../../layouts/auth-layout/auth-layout.component";

export const AUTH_ROUTES: Routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "login",
  },
  {
    path: "",
    component: AuthLayoutComponent,
    children: [
      {
        path: "login",
        component: LoginComponent,
      },
    ],
  },
];
