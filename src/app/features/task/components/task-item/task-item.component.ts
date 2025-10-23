import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { Task } from '../../model/task.model';

@Component({
  selector: "app-task-item",
  standalone: true,
  imports: [CommonModule, MatCheckboxModule, MatButtonModule, MatIconModule],
  templateUrl: "./task-item.component.html",
  styleUrl: "./task-item.component.scss",
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;

  @Output() toggle = new EventEmitter<void>();
  @Output() edit = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();

  onToggle() {
    this.toggle.emit();
  }

  onEdit() {
    this.edit.emit();
  }

  onDelete() {
    this.remove.emit();
  }
}
