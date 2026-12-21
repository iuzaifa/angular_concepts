import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmployeesComponent } from '../employees-component/employees-component';

@Component({
  imports: [FormsModule, CommonModule, EmployeesComponent],
  selector: 'app-simple-form',
  styleUrl: './simple-form.css',
  templateUrl: './simple-form.html',
})
export class SimpleForm {


  newFirstname:string = '';
  newLastname:string = '';
  users: any [] = []
  userList = signal(this.users)



  onAddSuperuser() {
    if (!this.newFirstname.trim() || !this.newLastname.trim()) {
        return;
    }
    this.users.push({
      type : 'superuser',
      firstname : this.newFirstname,
      lastname : this.newLastname
    })
    this.newFirstname = '';
    this.newLastname = '';
    console.log(this.users)

  }

  onAddAdmin(){
     if (!this.newFirstname.trim() || !this.newLastname.trim()) {
        return;
    }
    this.users.push({
      type : 'admin',
      firstname : this.newFirstname,
      lastname : this.newLastname
    })

     this.newFirstname = '';
    this.newLastname = '';
    console.log(this.users)
  }

  
}
