import { Component } from '@angular/core';
import { EmployeeCardComponent } from '../employee-card-component/employee-card-component';

export interface Employee {
  id: number;
  name: string;
  role: string;
  salary: number;
}
@Component({
  imports: [EmployeeCardComponent],
  selector: 'app-employees-component',
  styleUrl: './employees-component.css',
  templateUrl: './employees-component.html',
})
export class EmployeesComponent {
  
  employeeName :string = "Abu Huzaifa";
  employeeRole :string = "Java Developer";
  

  ondeleteuser(name:string){
     console.log('Employee deleted:', name);
  }

  deleteEmploye(id:number){
    console.log("Emloyee deleted "+id)
  }


  employees: Employee[] = [
    { id: 1, name: 'Huzaifa', role: 'Java Developer', salary: 65000 },
    { id: 2, name: 'Rahul', role: 'Angular Developer', salary: 55000 },
    { id: 3, name: 'Amit', role: 'React Developer', salary: 60000 },
    { id: 4, name: 'Sana', role: 'UI/UX Designer', salary: 45000 },
    { id: 5, name: 'Arman', role: 'Backend Developer', salary: 70000 },
    { id: 6, name: 'Priya', role: 'QA Engineer', salary: 50000 },
    { id: 7, name: 'Sameer', role: 'DevOps Engineer', salary: 80000 },
    { id: 8, name: 'Neha', role: 'Project Manager', salary: 95000 }
  ];

}
