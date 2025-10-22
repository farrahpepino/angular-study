import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MessageModel } from '../../Models/MessageModel';

@Component({
  selector: 'app-child',
  imports: [CommonModule],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child {
  @Input() name = "";
  @Input() people: { name: string; age: number }[] = [];
  @Output() messageEvent = new EventEmitter<MessageModel>();
  sendMessage(){
    const message: MessageModel = {
      sender: "Child",
      receiver: "Parent",
      content: "Hello from child!"
    }
    this.messageEvent.emit(message);
  }
}
