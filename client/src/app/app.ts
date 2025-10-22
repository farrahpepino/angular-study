import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Name } from '../Components/name/name';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Name],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client');
  currentName="Farrah Alyssa";
  personArray = [
    { name: 'Farrah', age: 21 },
    { name: 'Liam', age: 25 },
    { name: 'Noah', age: 20 }
  ];
}
