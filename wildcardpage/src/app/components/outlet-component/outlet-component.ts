import { Component } from '@angular/core';
import { HeaderComponent } from '../header-component/header-component';
import { FooterComponent } from '../footer-component/footer-component';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [HeaderComponent, FooterComponent, RouterOutlet],
  selector: 'app-outlet-component',
  styleUrl: './outlet-component.css',
  templateUrl: './outlet-component.html',
})
export class OutletComponent {

  
}
