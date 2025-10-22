import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Child } from '../Components/child/child';
import { MessageModel } from '../Models/MessageModel';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Child, CommonModule],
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
  message: MessageModel | null = null;

  receiveMessage(msg: MessageModel){
    this.message = msg;
    console.log(this.message);
  }
}
