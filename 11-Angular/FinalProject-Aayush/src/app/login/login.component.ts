import { Component } from '@angular/core';
import { FormGroup,FormBuilder,Validator, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar'
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm : FormGroup;

  constructor(private fb:FormBuilder,private router:Router,private snackBar: MatSnackBar){
    this.loginForm = this.fb.group({
      username: ['',Validators.required],
      password: ['',Validators.required]
    })
  }

  onLogin(){
    const {username,password} = this.loginForm.value;
    if(username=="admin" && password=="admin@123"){
      localStorage.setItem('auth','true');
      this.router.navigate(['/dashboard'])
    }
    else{
      this.snackBar.open('Invalid credentials','Close',{duration: 2000})
    }
  }
}
