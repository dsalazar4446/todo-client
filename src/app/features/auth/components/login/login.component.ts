import { Component, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatError, MatInputModule } from "@angular/material/input";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { MatCardModule } from "@angular/material/card";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";
import { DialogCreateUserComponent } from "../dialog-create-user/dialog-create-user.component";
import { UserFormSchema } from "../../model/user.model";
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatError,
    MatCardModule,
    MatIconModule,
  ],
  templateUrl: "./login.component.html",
  styleUrl: "./login.component.scss",
})
export class LoginComponent {
  email = signal<string>("");
  errorMsg = signal<string>("");
  title = "Iniciar sesión";
  isValid = signal<boolean>(false);

  constructor(
    private auth: AuthService,
    private router: Router,
    private dialog: MatDialog
  ) {}
  onEmailChange(value: string) {
    this.email.set(value);

    const result = UserFormSchema.safeParse({ email: value });
    result.success ? (this.isValid.set(true)) : (this.isValid.set(false));
    console.log(result.error);
    
    this.errorMsg.set(result.success ? "" : result.error.issues[0].message);
  }

  onSubmit() {
    console.log("onSubmit");

    const parsed = UserFormSchema.safeParse({ email: this.email() });
    if (!parsed.success) {
      this.errorMsg.set(parsed.error.issues[0].message);
      return;
    }

    this.auth.getUserByEmail(this.email()).subscribe({
      next: (resp) => {
        if (resp) {
          this.auth.saveSession(resp.user, resp.token);
          this.router.navigate(["/tasks"]);
        } else {
          this.openDialog();
        }
      },
      error: (err) => {
        console.log(err.error);

        if (err.error.name == "UserNotFoundError") {
          this.openDialog();
        }
      },
    });
  }

  openDialog() {
    const dialogRef = this.dialog.open(DialogCreateUserComponent, {
      data: { email: this.email },
      width: "400px",
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(result);

      if (result) {
        this.router.navigateByUrl("/tasks");
        this.auth.saveSession(result.user, result.token);
      }
    });
  }
}
