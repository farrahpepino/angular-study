import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-name',
  imports: [CommonModule],
  templateUrl: './name.html',
  styleUrl: './name.css'
})
export class Name {
  @Input() name = "";
  @Input() people: { name: string; age: number }[] = [];

  // input is data from parent to child
  // output is data from child to parent
}
