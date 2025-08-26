// src/app/custom-validation-form/custom-validation-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors, AsyncValidatorFn } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { debounceTime, map, switchMap, catchError } from 'rxjs/operators';

// --- Custom Synchronous Validators ---

/**
 * Forbidden Name Validator: Checks if a control's value contains a forbidden string.
 * @param forbiddenName The string that is not allowed.
 */
export function forbiddenNameValidator(forbiddenName: RegExp): (control: AbstractControl) => ValidationErrors | null {
  return (control: AbstractControl): ValidationErrors | null => {
    const isForbidden = forbiddenName.test(control.value);
    return isForbidden ? { 'forbiddenName': { value: control.value } } : null;
  };
}

/**
 * Password Match Validator: A cross-field validator for a FormGroup.
 * Checks if the 'password' and 'confirmPassword' fields match.
 */
export function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  // If either control doesn't exist or their values are not yet set, return null (no validation needed yet)
  if (!password || !confirmPassword || !password.value || !confirmPassword.value) {
    return null;
  }

  if (password.value !== confirmPassword.value) {
    confirmPassword.setErrors({ 'mismatch': true }); // Set error on the specific control
    return { 'mismatch': true }; // Also return error at FormGroup level
  } else {
    // If they match, ensure 'mismatch' error is cleared from confirmPassword
    if (confirmPassword.hasError('mismatch')) {
      const errors = confirmPassword.errors;
      if (errors) {
        // Create a new errors object, excluding 'mismatch'
        const newErrors = { ...errors };
        delete newErrors['mismatch'];

        // If no other errors, set errors to null
        if (Object.keys(newErrors).length === 0) {
          confirmPassword.setErrors(null);
        } else {
          // Otherwise, set the remaining errors
          confirmPassword.setErrors(newErrors);
        }
      }
    }
    return null; // Passwords match, no error at FormGroup level
  }
}


// --- Async Validator ---

/**
 * Unique Username Validator: Simulates an asynchronous call to check username availability.
 * Uses debounceTime to wait for user input to stabilize, and switchMap to cancel
 * previous requests if a new one comes in.
 */
export function uniqueUsernameValidator(
  userService: any // In a real app, this would be a UserService injected into a factory
): AsyncValidatorFn {
  return (control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> => {
    // Return null if control value is empty (no validation needed for empty field)
    if (!control.value) {
      return of(null);
    }

    // Simulate API call with a debounce
    return of(control.value).pipe(
      debounceTime(500), // Wait for 500ms after the last key press
      switchMap(username => userService.checkUsernameAvailability(username)), // Call the simulated service
      map(isAvailable => (isAvailable ? null : { 'usernameTaken': true })), // Map service response to validation error
      catchError(() => of(null)) // Handle errors, e.g., network issues, by returning null (valid)
    );
  };
}

// --- Simulated User Service (for async validator) ---
// In a real application, this would be an actual Angular service
class MockUserService {
  private existingUsernames = ['admin', 'user123', 'testuser'];

  checkUsernameAvailability(username: string): Observable<boolean> {
    console.log(`Checking username: "${username}"`);
    // Simulate network delay
    return new Observable<boolean>(observer => {
      setTimeout(() => {
        const isTaken = this.existingUsernames.includes(username.toLowerCase());
        observer.next(!isTaken); // True if available (username not taken), false if taken
        observer.complete();
      }, 1000); // Simulate 1-second delay
    });
  }
}


@Component({
  selector: 'app-custom-validation-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>User Registration</h2>
    <form [formGroup]="userRegistrationForm" (ngSubmit)="onSubmit()">

      <fieldset class="form-section">
        <h3>Account Details</h3>
        <div class="form-group">
          <label for="username">Username:</label>
          <input type="text" id="username" formControlName="username">
          <div *ngIf="userRegistrationForm.get('username')?.pending" class="validation-feedback">Checking availability...</div>
          <div *ngIf="userRegistrationForm.get('username')?.invalid && (userRegistrationForm.get('username')?.dirty || userRegistrationForm.get('username')?.touched)" class="error-message">
            <div *ngIf="userRegistrationForm.get('username')?.errors?.['required']">Username is required.</div>
            <div *ngIf="userRegistrationForm.get('username')?.errors?.['minlength']">Min 3 characters.</div>
            <div *ngIf="userRegistrationForm.get('username')?.errors?.['forbiddenName']">"admin" or "root" are forbidden.</div>
            <div *ngIf="userRegistrationForm.get('username')?.errors?.['usernameTaken']">Username is already taken.</div>
          </div>
        </div>

        <div class="form-group">
          <label for="password">Password:</label>
          <input type="password" id="password" formControlName="password">
          <div *ngIf="userRegistrationForm.get('password')?.invalid && (userRegistrationForm.get('password')?.dirty || userRegistrationForm.get('password')?.touched)" class="error-message">
            <div *ngIf="userRegistrationForm.get('password')?.errors?.['required']">Password is required.</div>
            <div *ngIf="userRegistrationForm.get('password')?.errors?.['minlength']">Min 6 characters.</div>
          </div>
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirm Password:</label>
          <input type="password" id="confirmPassword" formControlName="confirmPassword">
          <div *ngIf="userRegistrationForm.get('confirmPassword')?.invalid && (userRegistrationForm.get('confirmPassword')?.dirty || userRegistrationForm.get('confirmPassword')?.touched)" class="error-message">
            <div *ngIf="userRegistrationForm.get('confirmPassword')?.errors?.['required']">Confirm Password is required.</div>
            <div *ngIf="userRegistrationForm.errors?.['mismatch'] && userRegistrationForm.get('confirmPassword')?.touched">Passwords do not match.</div>
          </div>
        </div>
      </fieldset>

      <div class="form-actions">
        <button type="submit" [disabled]="userRegistrationForm.invalid" class="submit-btn">Register</button>
        <button type="button" (click)="resetForm()" class="reset-btn">Reset</button>
      </div>

      <div class="form-output">
        <h3>Form Value:</h3>
        <pre>{{ userRegistrationForm.value | json }}</pre>
        <h3>Form Status:</h3>
        <p>{{ userRegistrationForm.status }}</p>
      </div>
    </form>
  `,
  styles: [`
    .form-section {
      border: 1px solid #e0e0e0;
      padding: 20px;
      margin-bottom: 25px;
      border-radius: 8px;
      background-color: #f9f9f9;
    }
    .form-section h3 {
      color: #333;
      margin-top: 0;
      margin-bottom: 15px;
      border-bottom: 1px dotted #ccc;
      padding-bottom: 5px;
    }
    .form-group {
      margin-bottom: 15px;
    }
    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
      color: #555;
    }
    input[type="text"],
    input[type="email"],
    input[type="password"] {
      width: calc(100% - 22px); /* Account for padding and border */
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 1em;
    }
    input.ng-invalid.ng-touched {
      border-color: #d9534f; /* Highlight invalid fields */
    }
    .error-message {
      color: #d9534f;
      font-size: 0.9em;
      margin-top: 5px;
      font-weight: bold;
    }
    .validation-feedback {
      color: #007bff; /* Blue for pending/info */
      font-size: 0.9em;
      margin-top: 5px;
    }
    .submit-btn {
      background-color: #5cb85c;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1em;
      margin-right: 10px;
      transition: background-color 0.3s ease;
    }
    .submit-btn:hover {
      background-color: #4cae4c;
    }
    .submit-btn:disabled {
      background-color: #cccccc;
      cursor: not-allowed;
    }
    .reset-btn {
      background-color: #f0ad4e;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1em;
      transition: background-color 0.3s ease;
    }
    .reset-btn:hover {
      background-color: #ec971f;
    }
    .form-actions {
      margin-top: 30px;
      text-align: center;
    }
    .form-output {
      background-color: #e9e9e9;
      padding: 15px;
      border-radius: 8px;
      margin-top: 40px;
      font-size: 0.9em;
      overflow-x: auto;
    }
    .form-output pre {
      white-space: pre-wrap;
      word-wrap: break-word;
    }
  `]
})
export class CustomValidationFormComponent implements OnInit { // <-- ENSURE 'export' IS HERE
  userRegistrationForm!: FormGroup;
  private mockUserService = new MockUserService();

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.userRegistrationForm = this.fb.group({
      username: [
        '',
        [Validators.required, Validators.minLength(3), forbiddenNameValidator(/admin|root/i)],
        [uniqueUsernameValidator(this.mockUserService)]
      ],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, {
      validators: passwordMatchValidator
    });

    this.userRegistrationForm.valueChanges.subscribe(value => {
      // console.log('Form Value Changed:', value);
    });

    this.userRegistrationForm.statusChanges.subscribe(status => {
      // console.log('Form Status Changed:', status);
    });
  }

  // No 'f' getter here anymore.

  onSubmit(): void {
    this.userRegistrationForm.markAllAsTouched();

    if (this.userRegistrationForm.valid) {
      console.log('Registration Form Submitted!', this.userRegistrationForm.value);
      alert('Registration Successful! Check console for data.');
    } else {
      console.log('Form is invalid. Please check errors.');
    }
  }

  resetForm(): void {
    this.userRegistrationForm.reset({
      username: '',
      password: '',
      confirmPassword: ''
    });
    this.userRegistrationForm.setErrors(null);
  }
}