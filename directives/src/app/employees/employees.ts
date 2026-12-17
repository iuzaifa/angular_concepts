import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-employees',
  styleUrl: './employees.css',
  templateUrl: './employees.html',
})
export class Employees {

  isActive: boolean = false;

  toggleStatus() {
    this.isActive = !this.isActive
  }

  employees = [
    { id: 1, name: 'Rahul', department: 'IT' },
    { id: 2, name: 'Amit', department: 'HR' },
    { id: 3, name: 'Priya', department: 'Finance' }
  ];

  clearEmployees(){
    this.employees = [];
  }

  loadEmployees() {
    this.employees = [
      { id: 1, name: 'Rahul', department: 'IT' },
      { id: 2, name: 'Amit', department: 'HR' },
      { id: 3, name: 'Priya', department: 'Finance' }
    ]
  }

  role: string = 'ADMIN';

  changeRole () {
    this.role = "MANAGER"
  }
}
