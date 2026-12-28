import { Component } from '@angular/core';
import { Catalogue } from './catalogue/catalogue';

@Component({
  selector: 'app-root',
  imports: [Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
