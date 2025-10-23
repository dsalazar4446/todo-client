import { CommonModule } from '@angular/common';
import { Component, Inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogContainer } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { AlertService } from '../../../../shared/services/alert.service';
import { Task, TaskFormSchema } from '../../model/task.model';
import { TaskService } from '../../services/task.service';
import { z } from "zod";
import { AuthService } from '../../../auth/services/auth.service';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: "app-task-form",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatCheckboxModule,
    MatIconModule,
    MatDialogContent,
  ],
  templateUrl: "./task-form.component.html",
  styleUrl: "./task-form.component.scss",
})
export class TaskFormComponent {
  isEdit = false;
  form!: FormGroup;
  files = signal<File[]>([]);
  previews = signal<{ name: string; url: string }[]>([]);
  submitting = signal(false);
  isMobile = false;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Task | null,
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<TaskFormComponent>,
    private taskService: TaskService,
    private authService: AuthService,
    private alert: AlertService,
    private breakpointObserver: BreakpointObserver
    
    
  ) {}

  ngOnInit() {
    
    this.isMobile = this.breakpointObserver.isMatched("(max-width: 768px)");

    this.form = this.fb.group({
      title: [
        "",
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100),
        ],
      ],
      description: ["", [Validators.maxLength(300)]],
      completed: [false],
    });

    if (this.data) {
      this.isEdit = true;
      this.form.patchValue({
        title: this.data.title,
        description: this.data.description ?? "",
        completed: this.data.completed,
      });
    }
  }

  get f() {
    return this.form.controls;
  }

  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    const files = Array.from(input.files);

    const validation = TaskFormSchema.pick({ attachments: true }).safeParse({
      attachments: files,
    });
    if (!validation.success) {
      this.alert.error(
        "Error en los archivos",
        validation.error.issues[0].message
      );
      return;
    }

    this.files.set(files);
    this.previews.set(
      files.map((file) => ({
        name: file.name,
        url: URL.createObjectURL(file),
      }))
    );
  }

  removeFile(index: number) {
    this.files.set(this.files().filter((_, i) => i !== index));
    this.previews.set(this.previews().filter((_, i) => i !== index));
  }

  onSubmit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const validation = TaskFormSchema.safeParse({
      ...this.form.value,
      attachments: this.files(),
    });
    console.log(validation);

    if (!validation.success) {
      this.alert.error(
        "Error de validación",
        validation.error.issues[0].message
      );
      return;
    }
    const user = this.authService.getUser();
    const partial: Partial<Task> = validation.data as Partial<Task>;
    const payload = {
      ...partial,
      userEmail: user?.email as string,
    };

    this.submitting.set(true);
    const request$ = this.isEdit
      ? this.taskService.update(this.data!.id, payload)
      : this.taskService.create(payload);

    request$.subscribe({
      next: (task) => {
        if (this.files().length > 0) {
          this.files().forEach((f) =>
            this.taskService.uploadAttachment(f, task.id).subscribe({
              error: (err) =>
                this.alert.error("Error al subir archivo", err.message),
            })
          );
        }
        this.alert.success(this.isEdit ? "Tarea actualizada" : "Tarea creada");
        this.dialogRef.close(true);
      },
      error: (err) => this.alert.error("Error al guardar tarea", err.message),
      complete: () => this.submitting.set(false),
    });
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
