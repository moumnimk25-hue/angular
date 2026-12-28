import { Component, signal } from '@angular/core';
import { Person } from '../person/person';

@Component({
  selector: 'app-person-list',
  imports: [Person],
  templateUrl: './person-list.html',
  styleUrl: './person-list.css'
})
export class PersonList {

  persons = signal([
    {
      id: 1,
      name: 'Ahmed',
      age: 22,
      email: 'ahmed@gmail.com'
    },
    {
      id: 2,
      name: 'Sara',
      age: 21,
      email: 'sara@gmail.com'
    },
    {
      id: 3,
      name: 'Youssef',
      age: 24,
      email: 'youssef@gmail.com'
    }
  ]);

}
