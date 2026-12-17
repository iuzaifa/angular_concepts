import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-two-way-data-binding',
  styleUrl: './two-way-data-binding.css',
  templateUrl: './two-way-data-binding.html',
})
export class TwoWayDataBinding {

  username = '';
}
