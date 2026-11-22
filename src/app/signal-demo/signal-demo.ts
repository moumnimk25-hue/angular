
import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/task';
import { TaskCard } from '../task-card/task-card';


@Component({
  selector: 'app-signal-demo',
  standalone: true,
  imports: [FormsModule, TaskCard],
  templateUrl: './signal-demo.html',
  styleUrl: './signal-demo.css'
})
export class SignalDemo {

  // Liste des tâches
  tasks = signal<Task[]>([
    { id: 1, title: 'Lire Angular', completed: false },
    { id: 2, title: 'Installer CLI', completed: true },
    { id: 3, title: 'Créer TaskFlow', completed: false }
  ]);

  // Nouvelle tâche
  newTask = '';

  // Nombre total de tâches
  count = computed(() => this.tasks().length);

  // Nombre de tâches non terminées
  pendingTasks = computed(() =>
    this.tasks().filter(task => !task.completed).length
  );

  // Ajouter une tâche
  addTask() {
    if (this.newTask.trim() !== '') {

      const task: Task = {
        id: Date.now(),
        title: this.newTask.trim(),
        completed: false
      };

      this.tasks.update(items => [...items, task]);

      this.newTask = '';
    }
  }

  // Recevoir l'événement envoyé par TaskCard
  onCompleted(id: number) {
    this.tasks.update(items =>
      items.map(task =>
        task.id === id
          ? { ...task, completed: true }
          : task
      )
    );
  }

  // Terminer ou réactiver une tâche depuis le parent si nécessaire
  toggleTask(id: number) {
    this.tasks.update(items =>
      items.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Vider la liste
  clear() {
    this.tasks.set([]);
  }
}
