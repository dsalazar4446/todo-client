import { Injectable } from '@angular/core';
import { MatSnackBar } from "@angular/material/snack-bar";

@Injectable({
  providedIn: "root",
})
export class AlertService {
  constructor(private snack: MatSnackBar) {}

  success(msg: string) {
    this.snack.open(msg, "OK", {
      duration: 3000,
      panelClass: ["alert-success"],
    });
  }

  error(title: string, msg?: string) {
    this.snack.open(`${title}${msg ? ": " + msg : ""}`, "Cerrar", {
      duration: 5000,
      panelClass: ["alert-error"],
    });
  }
}
