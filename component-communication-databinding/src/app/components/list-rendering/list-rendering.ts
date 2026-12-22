import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list-rendering',
  styleUrl: './list-rendering.css',
  templateUrl: './list-rendering.html',
})
export class ListRendering {


  items = signal(['Angular', 'React', 'Java', 'Spring bott'])


  add(){
    this.items.update(arr => [...arr , 'Next Js'])
  }

  clear(){
    this.items.set([]);
  }

  reset() {
    this.items.set(['Angular', 'React', 'Java', 'Spring boot'])
  }


}
