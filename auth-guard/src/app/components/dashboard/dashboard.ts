import { Component } from '@angular/core';
import { Auth } from '../../auth/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {

  constructor(private auth : Auth, private router : Router){}

  logout(){
    this.auth.logout()
    this.router.navigate(['/login'])
  }
}
