import { Component, Input, Output, EventEmitter, input } from '@angular/core';
import { Employee } from '../employees-component/employees-component';

@Component({
  imports: [],
  selector: 'app-employee-card-component',
  styleUrl: './employee-card-component.css',
  templateUrl: './employee-card-component.html',
})
export class EmployeeCardComponent {

  readonly name = input<string>('');
  readonly role = input<string>('');
  @Input() employee: Employee[] = [];

  @Output() delete = new EventEmitter<string>();
  @Output() deleteEmployee = new EventEmitter<number>();


  deleteuser() {
    this.delete.emit(this.name());
  }

  deleteEmployeeById(id: number) {
    this.deleteEmployee.emit(id);
    // update the local employee array to remove the deleted employee
      this.employee = this.employee.filter((emp) => emp.id !== id);



  }




}
