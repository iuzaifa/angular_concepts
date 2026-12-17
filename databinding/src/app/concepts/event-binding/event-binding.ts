import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-event-binding',
  styleUrl: './event-binding.css',
  templateUrl: './event-binding.html',
})
export class EventBinding {

  message : string = "";
  showMessage() {
    this.message = "Hello Angular"
  }

  a : number = 0;
  b : number = 0;
  r : number = 0;

  submation() {
    this.r = this.a + this.b;
  }
}
