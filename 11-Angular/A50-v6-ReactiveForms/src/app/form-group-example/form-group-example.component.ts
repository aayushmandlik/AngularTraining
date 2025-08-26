// src/app/form-group-example/form-group-example.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-group-example',
  standalone: true, // <--- **THIS MUST BE EXACTLY 'standalone: true'**
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    `,
    styles: [`
        .form-group { margin-bottom: 15px; }
        input { padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
        .error-message { color: red; font-size: 0.8em; margin-top: 5px; }
      `] // <--- Ensure these brackets are here
    })
export class FormGroupExampleComponent implements OnInit {
  // 1. Declare a FormGroup instance
  userProfileForm!: FormGroup; // Use definite assignment assertion or initialize in constructor/ngOnInit

  ngOnInit(): void {
    // 2. Initialize the FormGroup with FormControl instances
    this.userProfileForm = new FormGroup({
      firstName: new FormControl('', Validators.required), // FormControl with initial value and validator
      lastName: new FormControl('', Validators.required),
      // 3. Nest another FormGroup
      address: new FormGroup({
        street: new FormControl(''),
        city: new FormControl('')
      })
    });

    // Optional: Subscribe to value changes of the entire form
    this.userProfileForm.valueChanges.subscribe(value => {
      console.log('Form value changed:', value);
    });

    // Optional: Subscribe to status changes of the entire form
    this.userProfileForm.statusChanges.subscribe(status => {
      console.log('Form status changed:', status);
    });
  }

  onSubmit(): void {
    if (this.userProfileForm.valid) {
      console.log('Form Submitted!', this.userProfileForm.value);
      alert('Form Submitted! Check console for data.');
      this.userProfileForm.reset(); // Reset the form after submission
    } else {
      console.log('Form is invalid.');
      // Optionally, mark all controls as touched to display errors
      this.userProfileForm.markAllAsTouched();
    }
  }
}