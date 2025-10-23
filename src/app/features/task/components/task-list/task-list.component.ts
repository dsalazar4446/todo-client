import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from "@angular/material/icon";
import { MatCheckboxModule } from "@angular/material/checkbox"
import { BreakpointObserver, Breakpoints } from "@angular/cdk/layout";


import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskItemComponent } from '../task-item/task-item.component';
import { Task } from '../../model/task.model';
import { AlertService } from '../../../../shared/services/alert.service';
import { TaskService } from '../../services/task.service';
import { DeleteDialogComponent } from '../delete-dialog/delete-dialog.component';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatButtonToggleModule } from "@angular/material/button-toggle";

import { MatFormFieldModule } from "@angular/material/form-field";
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { debounceTime } from 'rxjs';


@Component({
  selector: "app-task-list",
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatDialogModule,
    TaskItemComponent,
    MatCardModule,
    MatProgressBarModule,
    MatButtonToggleModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule
  ],
  templateUrl: "./task-list.component.html",
  styleUrl: "./task-list.component.scss",
})
export class TaskListComponent {
  tasks = signal<Task[]>([]);
  loading = signal(false);
  isMobile = false;
  filter: "all" | "completed" | "pending" = "all"; // all | completed | pending
  searchControl = new FormControl("");

  constructor(
    private taskService: TaskService,
    private dialog: MatDialog,
    private alert: AlertService,
    private breakpointObserver: BreakpointObserver
  ) {}

  ngOnInit() {
    this.onSearch()
    this.loadTasks();
    this.breakpointObserver
      .observe("(max-width: 768px)")
      .subscribe((result) => {
        this.isMobile = result.matches;
      });
    this.isMobile = this.breakpointObserver.isMatched([
      Breakpoints.Handset,
      "(max-width: 768px)",
    ]);
  }

onSearch(){
  this.searchControl.valueChanges.pipe(debounceTime(300)).subscribe((term) => {
    console.log(term);
    
    if (term && term.length > 0) {
      this.searchTasks(term);
    } else {
      this.loadTasks();
    }
  });
}
  applyFilter(e: any) {
    console.log(e);
    this.filter = e.value;

    if (this.filter === "all") {
      console.log("all");

      this.loadTasks();
    }
    if (this.filter === "pending") {
      console.log("pending");

      this.loadPendingTasks();
    }
    if (this.filter === "completed") {
      console.log("completed");

      this.loadCompletedTasks();
    }

    // this.tasks.update((t) => [...t]);
  }

  searchTasks(term: string) {
    this.loading.set(true);
    this.taskService.getAll(term).subscribe({
      next: (data) => {
        this.tasks.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.alert.error("Error al buscar tareas", err.message);
        this.loading.set(false);
      },
    });
  }

  loadTasks() {
    this.loading.set(true);
    this.taskService.getAll().subscribe({
      next: (data) => {
        this.tasks.set(data);
        this.loading.set(false);
      },
      error: (err: any) => {
        this.alert.error("Error al cargar tareas", err.message);
        this.loading.set(false);
      },
    });
  }
  loadPendingTasks() {
    this.loading.set(true);
    this.taskService.pending().subscribe({
      next: (data) => {
        console.log("[loadPendingTasks]", data);

        this.tasks.set(data);
        this.loading.set(false);
      },
      error: (err: any) => {
        this.alert.error("Error al cargar tareas", err.message);
        this.loading.set(false);
      },
    });
  }
  loadCompletedTasks() {
    this.loading.set(true);
    this.taskService.completed().subscribe({
      next: (data) => {
        console.log("[loadCompletedTasks]", data);

        this.tasks.set(data);
        this.loading.set(false);
        console.log("[loadPendingTasks]", data);
      },
      error: (err: any) => {
        this.alert.error("Error al cargar tareas", err.message);
        this.loading.set(false);
      },
    });
  }

  addTask() {
    const isMobile = this.breakpointObserver.isMatched([
      Breakpoints.Handset,
      "(max-width: 768px)",
    ]);
    const dialog = this.dialog.open(TaskFormComponent, {
      width: isMobile ? "100%" : "450px",
      height: isMobile ? "100%" : "auto",
      maxWidth: isMobile ? "100vw" : "90vw",
      maxHeight: isMobile ? "100vh" : "90vh",
      panelClass: isMobile ? "dialog-fullscreen" : "",
      autoFocus: false,
    });
    dialog.afterClosed().subscribe((created) => created && this.loadTasks());
  }

  editTask(task: Task) {
    const isMobile = this.breakpointObserver.isMatched([
      Breakpoints.Handset,
      "(max-width: 768px)",
    ]);

    const dialog = this.dialog.open(TaskFormComponent, {
      width: isMobile ? "100%" : "450px",
      height: isMobile ? "100%" : "auto",
      maxWidth: isMobile ? "100vw" : "90vw",
      maxHeight: isMobile ? "100vh" : "90vh",
      panelClass: isMobile ? "dialog-fullscreen" : "",
      data: task,
      autoFocus: false,
    });
    dialog.afterClosed().subscribe((updated) => updated && this.loadTasks());
  }

  deleteTask(task: Task) {
    const confirm = this.dialog.open(DeleteDialogComponent, {
      width: "450px",
      maxWidth: "90vw",
      maxHeight: "90vh",

      data: { title: task.title },
    });
    confirm.afterClosed().subscribe((ok) => {
      if (ok) {
        this.taskService.delete(task.id).subscribe({
          next: () => {
            this.alert.success("Tarea eliminada");
            this.loadTasks();
          },
          error: (err) =>
            this.alert.error("Error al eliminar tarea", err.message),
        });
      }
    });
  }

  toggleCompleted(task: Task) {
    this.taskService.toogle(task.id, { completed: !task.completed }).subscribe({
      next: () => this.loadTasks(),
      error: (err) =>
        this.alert.error("Error al actualizar estado", err.message),
    });
  }
}
