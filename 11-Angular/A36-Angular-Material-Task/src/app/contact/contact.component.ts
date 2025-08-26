import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm: FormGroup;

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      // Simulate form submission (e.g., API call)
      console.log('Contact Form Submitted', this.contactForm.value);
      this.snackBar.open('Message sent successfully!', 'Close', { duration: 3000 });
      this.contactForm.reset();
    } else {
      this.snackBar.open('Please fill out all required fields.', 'Close', { duration: 3000 });
    }
  }
}