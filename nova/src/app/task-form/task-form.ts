import { Component, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { TaskService } from '../task.service';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  taskService = inject(TaskService);

  form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3)
      ]
    }),

    priority: new FormControl<Task['priority']>('medium', {
      nonNullable: true
    }),

    dueDate: new FormControl('', {
      nonNullable: true
    })
  });

  save() {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    this.taskService.add({
      id: 0,
      title: value.title,
      completed: false,
      priority: value.priority,
      dueDate: value.dueDate
    });

    this.form.reset();
  }
}
