import {
  Component,
  inject,
  signal,
  computed
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import { TaskService } from '../task.service';
import { Task } from '../task.model';
import { TaskForm } from '../task-form/task-form';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-taskflow',
  imports: [FormsModule, TaskForm, TaskCard],
  templateUrl: './taskflow.html',
  styleUrl: './taskflow.css'
})
export class Taskflow {

  taskService = inject(TaskService);

  tasks = this.taskService.tasks;

  title = signal('TaskFlow');
  showTitle = signal(true);

  query = signal('');
  priority = signal<'all' | Task['priority']>('all');
  showCompleted = signal(true);

  count = computed(() => this.tasks().length);

  completedCount = computed(() =>
    this.tasks().filter(t => t.completed).length
  );

  pendingCount = computed(() =>
    this.tasks().filter(t => !t.completed).length
  );

  filteredTasks = computed(() => {
    const q = this.query().toLowerCase();
    const p = this.priority();

    return this.tasks().filter(t =>
      t.title.toLowerCase().includes(q) &&
      (p === 'all' || t.priority === p) &&
      (this.showCompleted() || !t.completed)
    );
  });

  rename() {
    this.title.set('Mes tâches');
  }

  restoreTitle() {
    this.title.set('TaskFlow');
    this.showTitle.set(true);
  }

  onCompleted(id: number) {
    this.taskService.toggle(id);
  }

  onRemoved(id: number) {
    this.taskService.remove(id);
  }

  onRenamed(id: number, title: string) {
    this.taskService.rename(id, title);
  }

  clear() {
    this.taskService.clear();
  }
}
