import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../../features/auth/services/auth.service";

export const GuestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  console.log("GuestGuard", auth.isAuthenticated());
  console.log("router", router.url);

  if (auth.isAuthenticated()) {
    router.navigate(["/tasks"]);
    return false;
  }
  return true;
};
