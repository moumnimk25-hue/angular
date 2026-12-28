import {
  Component,
  input,
  output,
  signal
} from '@angular/core';

import {
  DatePipe,
  UpperCasePipe
} from '@angular/common';

import { FormsModule } from '@angular/forms';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-card',
  imports: [DatePipe, UpperCasePipe, FormsModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css'
})
export class TaskCard {

  task = input.required<Task>();

  completed = output<number>();
  removed = output<number>();
  renamed = output<string>();

  editing = signal(false);
  newTitle = signal('');

  markDone() {
    this.completed.emit(this.task().id);
  }

  remove() {
    this.removed.emit(this.task().id);
  }

  startEdit() {
    this.newTitle.set(this.task().title);
    this.editing.set(true);
  }

  saveTitle() {
    if (this.newTitle().trim().length < 3) return;

    this.renamed.emit(this.newTitle().trim());
    this.editing.set(false);
  }
}
