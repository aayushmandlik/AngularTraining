import { Component } from '@angular/core';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  model = {
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };

  onSubmit(form: any): void {
    if (form.valid && this.model.password === this.model.confirmPassword) {
      alert('Sign Up Successful! Welcome, ' + this.model.name);
      // In a real app, send form data to a backend service here
      form.reset();
      this.model = { name: '', email: '', phone: '', password: '', confirmPassword: '' };
    }
  }
}