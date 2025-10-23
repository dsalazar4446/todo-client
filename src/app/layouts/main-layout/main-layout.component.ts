import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from "@angular/material/toolbar";

import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: "app-main-layout",
  standalone: true,
  imports: [RouterOutlet, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: "./main-layout.component.html",
  styleUrl: "./main-layout.component.scss",
})
export class MainLayoutComponent {
  constructor(private auth: AuthService, private router: Router, private authService: AuthService) {}

  logout() {
    this.auth.logout();
    this.router.navigate(["/auth/login"]);
  }
  isAuthenticated() {
    return this.authService.isAuthenticated();
  }
}
