
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { TaskList } from './task-list/task-list';
import { SignalDemo } from './signal-demo/signal-demo';
import {
  UpperCasePipe,
  LowerCasePipe,
  DatePipe,
  CurrencyPipe
} from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    TaskList,
    UpperCasePipe,
    LowerCasePipe,
    DatePipe,
    CurrencyPipe,
    SignalDemo,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  today = new Date();
}
