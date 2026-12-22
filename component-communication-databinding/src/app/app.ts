import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SimpleForm } from './components/simple-form/simple-form';
import { ListRendering } from './components/list-rendering/list-rendering';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SimpleForm, ListRendering],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('component-communication-databinding');
}
