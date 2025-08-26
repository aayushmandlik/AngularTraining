import { Component, inject, OnInit } from '@angular/core';
import { Validators,FormGroup,FormControl } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit{
  registrationForm!:FormGroup;
  constructor(private router:Router){}

  ngOnInit(): void {
    
    this.registrationForm = new FormGroup({
      username: new FormControl('',[
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(10)
      ]),
      email: new FormControl('',[
        Validators.required,
        Validators.email
      ]),
      password: new FormControl('',[
        Validators.required,
        Validators.minLength(6)
      ])
    })
  }

    onSubmit(): void {
    if (this.registrationForm.valid) {
      this.router.navigate(['login'])
    } else {
      console.log('Form is invalid. Please check errors.');
      // Optionally, mark all fields as touched to show errors immediately
      this.registrationForm.markAllAsTouched();
      alert('Please correct the form errors.');
    }
  }

}
