import { Component } from '@angular/core';
import { NgIf } from '../../../../node_modules/@angular/common/types/_common_module-chunk';

@Component({
  imports: [],
  selector: 'app-event-binding',
  styleUrl: './event-binding.css',
  templateUrl: './event-binding.html',
})
export class EventBinding {

  message : string = "";
  showMessage() {
    this.message = "Hello Angular"
  }
}
