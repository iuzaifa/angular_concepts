import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Interpolation } from './concepts/interpolation/interpolation';
import { PropertyBinding } from './concepts/property-binding/property-binding';
import { EventBinding } from './concepts/event-binding/event-binding';
import { TwoWayDataBinding } from './concepts/two-way-data-binding/two-way-data-binding';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Interpolation, PropertyBinding, EventBinding, TwoWayDataBinding],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('databinding');
}
