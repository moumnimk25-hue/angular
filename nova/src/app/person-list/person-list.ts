import { Component } from '@angular/core';
import { Person } from '../person/person';

@Component({
  selector: 'app-person-list',
  imports: [Person],
  templateUrl: './person-list.html',
  styleUrl: './person-list.css'
})
export class PersonList { }
