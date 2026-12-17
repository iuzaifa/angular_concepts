import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductComponent } from './product/product.component';
import { CategoryComponent } from './category-component/category-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductComponent, CategoryComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demo_app');
}
