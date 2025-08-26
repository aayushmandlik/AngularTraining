import { Component } from '@angular/core';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent {
  students: Student[] = [
    {id:1,studentName:"Raju",rollno:10},
    {id:2,studentName:"Ramesh",rollno:20},
    {id:3,studentName:"Rakesh",rollno:30}
  ]

}
class Student{
  id:number=0;
  studentName:string=""
  rollno:number=0;
}