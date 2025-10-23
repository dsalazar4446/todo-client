import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../../features/auth/services/auth.service";

export const AuthGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  console.log("AuthGuard", auth.isAuthenticated());
  console.log("router", router.url);
  
  if (auth.isAuthenticated()) return true;

  router.navigate(["/auth/login"]);
  return false;
};
