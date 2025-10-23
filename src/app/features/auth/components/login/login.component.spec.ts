import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule, provideAnimations } from "@angular/platform-browser/animations";

import { LoginComponent } from './login.component';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { of, throwError } from 'rxjs';
import { DialogCreateUserComponent } from '../dialog-create-user/dialog-create-user.component';
import { LoginUserResponse } from '../../model/user.model';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authServiceMock: jasmine.SpyObj<AuthService>;
  let routerMock: jasmine.SpyObj<Router>;
  let dialogMock: jasmine.SpyObj<MatDialog>;
  

  beforeEach(async () => {
    authServiceMock = jasmine.createSpyObj("AuthService", [
      "getUserByEmail",
      "saveSession",
    ]);
    routerMock = jasmine.createSpyObj("Router", ["navigate", "navigateByUrl"]);
    dialogMock = jasmine.createSpyObj("MatDialog", ["open"]);

    await TestBed.configureTestingModule({
      imports: [LoginComponent, NoopAnimationsModule],
      providers: [
        provideAnimations(),
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: MatDialog, useValue: dialogMock },
      ],
    }).compileComponents();
    
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("debería crear el componente", () => {
    expect(component).toBeTruthy();
  });

  it("debería validar correctamente un email válido", () => {
    component.onEmailChange("test@example.com");
    expect(component.isValid()).toBeTrue();
    expect(component.errorMsg()).toBe("");
  });

  it("debería marcar inválido si el email no es válido", () => {
    component.onEmailChange("bad-email");
    expect(component.isValid()).toBeFalse();
    expect(component.errorMsg().length).toBeGreaterThan(0);
  });

  it("debería llamar a getUserByEmail en submit si es válido", () => {
    const mockUser: LoginUserResponse = {
      user: { id: "asas", email: "test@example.com", createdAt: "10/10/10" },
      token: "123",
    };
    authServiceMock.getUserByEmail.and.returnValue(of(mockUser));

    component.onEmailChange("test@example.com");
    component.onSubmit();

    expect(authServiceMock.getUserByEmail).toHaveBeenCalledWith(
      "test@example.com"
    );
    expect(authServiceMock.saveSession).toHaveBeenCalledWith(
      mockUser.user,
      mockUser.token
    );
    expect(routerMock.navigate).toHaveBeenCalledWith(["/tasks"]);
  });

  it("debería abrir el diálogo si no existe el usuario", () => {
    authServiceMock.getUserByEmail.and.returnValue(of(null));
    const afterClosedSpy = jasmine.createSpyObj("MatDialogRef", [
      "afterClosed",
    ]);

    afterClosedSpy.afterClosed.and.returnValue(
      of({ user: { email: "x" }, token: "y" })
    );
    dialogMock.open.and.returnValue(afterClosedSpy);


    component.onEmailChange("nuevo@correo.com");
    component.onSubmit();

    expect(dialogMock.open).toHaveBeenCalledWith(
      DialogCreateUserComponent,
      jasmine.objectContaining({
        data: jasmine.any(Object),
        width: "400px",
      })
    );
    expect(authServiceMock.saveSession).toHaveBeenCalled();
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith("/tasks");
  });

  it("debería abrir el diálogo si responde error tipo UserNotFoundError", () => {
    authServiceMock.getUserByEmail.and.returnValue(
      throwError(() => ({
        error: { name: "UserNotFoundError" },
      }))
    );
    const afterClosedSpy = jasmine.createSpyObj("MatDialogRef", [
      "afterClosed",
    ]);
    afterClosedSpy.afterClosed.and.returnValue(of(null));
    dialogMock.open.and.returnValue(afterClosedSpy);

    component.onEmailChange("nuevo@correo.com");
    component.onSubmit();

    expect(dialogMock.open).toHaveBeenCalled();
  });

});
