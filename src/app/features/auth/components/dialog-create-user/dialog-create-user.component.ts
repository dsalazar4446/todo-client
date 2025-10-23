import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogContent, MatDialogModule, MatDialogRef } from "@angular/material/dialog";
import { AuthService } from "../../services/auth.service";
import { AlertService } from "../../../../shared/services/alert.service";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: "app-dialog-create-user",
  standalone: true,
  imports: [ MatDialogModule,MatDialogActions, MatDialogContent, MatButtonModule],
  templateUrl: "./dialog-create-user.component.html",
  styleUrl: "./dialog-create-user.component.scss",
})
export class DialogCreateUserComponent {
  title = "Usuario no encontrado"
  message = {
    p1: 'No se encontró el correo ',
    p2: '¿Deseas registrarlo?',
  }
  buttonClose = "Cancelar"
  buttonRegister = "Registrar"
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { email:any },
    private ref: MatDialogRef<DialogCreateUserComponent>,
    private auth: AuthService,
    private alert: AlertService
  ) {}

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    console.log(this.data);
    
  }
  register() {
    this.auth.createUser(this.data.email()).subscribe({
      next: (resp) => {
        console.log(resp);
        
        this.alert.success("Usuario registrado correctamente");
        this.ref.close(resp);
      },
      error: (err) => {
        console.log(err);
        
        this.alert.error("Error al registrar usuario", err.message)
      }
    });
  }

  close() {
    this.ref.close(false);
  }
}
