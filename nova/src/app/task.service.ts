import { Injectable, signal } from '@angular/core';
import { Task } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private state = signal<Task[]>([
    {
      id: 1,
      title: 'Lire le cours Angular',
      completed: false,
      priority: 'high',
      dueDate: '2026-12-30'
    },
    {
      id: 2,
      title: 'Installer le CLI',
      completed: true,
      priority: 'low',
      dueDate: '2026-12-28'
    },
    {
      id: 3,
      title: 'Créer TaskFlow',
      completed: false,
      priority: 'medium',
      dueDate: '2026-12-31'
    }
  ]);

  readonly tasks = this.state.asReadonly();

  private nextId = 4;

  add(task: Task) {
    this.state.update(items => [
      ...items,
      { ...task, id: this.nextId++ }
    ]);
  }

  remove(id: number) {
    this.state.update(items =>
      items.filter(t => t.id !== id)
    );
  }

  toggle(id: number) {
    this.state.update(items =>
      items.map(t =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  }

  rename(id: number, title: string) {
    this.state.update(items =>
      items.map(t =>
        t.id === id ? { ...t, title: title } : t
      )
    );
  }

  clear() {
    this.state.set([]);
  }
}
