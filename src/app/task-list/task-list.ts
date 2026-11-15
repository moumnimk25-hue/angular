
import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {

  tasks = [
    { id: 1, title: 'Lire le cours Angular' },
    { id: 2, title: 'Installer le CLI' },
    { id: 3, title: 'Créer TaskFlow' }
  ];

  clearTasks() {
    this.tasks = [];
  }

  resetTasks() {
    this.tasks = [
      { id: 1, title: 'Lire le cours Angular' },
      { id: 2, title: 'Installer le CLI' },
      { id: 3, title: 'Créer TaskFlow' }
    ];
  }
}
