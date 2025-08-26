// src/app/complex-user-form/complex-user-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule, AbstractControl } from '@angular/forms'; // Import AbstractControl

@Component({
  selector: 'app-complex-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>User Profile Form</h2>
    <form [formGroup]="userProfileForm" (ngSubmit)="onSubmit()">

      <fieldset formGroupName="personalDetails" class="form-section">
        <h3>Personal Details</h3>
        <div class="form-group">
          <label for="firstName">First Name:</label>
          <input type="text" id="firstName" formControlName="firstName">
          <div *ngIf="getPersonalDetailsControl('firstName')?.invalid && (getPersonalDetailsControl('firstName')?.dirty || getPersonalDetailsControl('firstName')?.touched)" class="error-message">
            <div *ngIf="getPersonalDetailsControl('firstName')?.errors?.['required']">First Name is required.</div>
            <div *ngIf="getPersonalDetailsControl('firstName')?.errors?.['minlength']">Min 2 characters.</div>
          </div>
        </div>

        <div class="form-group">
          <label for="lastName">Last Name:</label>
          <input type="text" id="lastName" formControlName="lastName">
          <div *ngIf="getPersonalDetailsControl('lastName')?.invalid && (getPersonalDetailsControl('lastName')?.dirty || getPersonalDetailsControl('lastName')?.touched)" class="error-message">
            <div *ngIf="getPersonalDetailsControl('lastName')?.errors?.['required']">Last Name is required.</div>
          </div>
        </div>

        <div class="form-group">
          <label for="email">Email:</label>
          <input type="email" id="email" formControlName="email">
          <div *ngIf="getPersonalDetailsControl('email')?.invalid && (getPersonalDetailsControl('email')?.dirty || getPersonalDetailsControl('email')?.touched)" class="error-message">
            <div *ngIf="getPersonalDetailsControl('email')?.errors?.['required']">Email is required.</div>
            <div *ngIf="getPersonalDetailsControl('email')?.errors?.['email']">Invalid email format.</div>
          </div>
        </div>
      </fieldset>

      <fieldset formGroupName="contact" class="form-section">
        <h3>Contact Details</h3>
        <div class="form-group">
          <label for="street">Street:</label>
          <input type="text" id="street" formControlName="street">
        </div>

        <div class="form-group">
          <label for="city">City:</label>
          <input type="text" id="city" formControlName="city">
        </div>

        <div class="form-group">
          <label for="zipCode">Zip Code:</label>
          <input type="text" id="zipCode" formControlName="zipCode">
        </div>
      </fieldset>

      <fieldset class="form-section">
        <h3>Phone Numbers</h3>
        <div formArrayName="phoneNumbers">
          <div *ngFor="let phoneGroup of phoneNumbers.controls; let i = index" [formGroupName]="i" class="phone-entry">
            <div class="form-group">
              <label for="type-{{i}}">Type:</label>
              <select id="type-{{i}}" formControlName="type">
                <option value="Mobile">Mobile</option>
                <option value="Home">Home</option>
                <option value="Work">Work</option>
              </select>
            </div>
            <div class="form-group">
              <label for="number-{{i}}">Number:</label>
              <input type="text" id="number-{{i}}" formControlName="number">
              <div *ngIf="phoneGroup.get('number')?.invalid && (phoneGroup.get('number')?.dirty || phoneGroup.get('number')?.touched)" class="error-message">
                <div *ngIf="phoneGroup.get('number')?.errors?.['required']">Number is required.</div>
                <div *ngIf="phoneGroup.get('number')?.errors?.['pattern']">Invalid phone format.</div>
              </div>
            </div>
            <button type="button" (click)="removePhoneNumber(i)" class="remove-btn">Remove</button>
          </div>
        </div>
        <button type="button" (click)="addPhoneNumber()" class="add-btn">Add Phone Number</button>
      </fieldset>

      <div class="form-actions">
        <button type="submit" [disabled]="userProfileForm.invalid" class="submit-btn">Submit Form</button>
        <button type="button" (click)="resetForm()" class="reset-btn">Reset Form</button>
      </div>

      <div class="form-output">
        <h3>Form Value:</h3>
        <pre>{{ userProfileForm.value | json }}</pre>
        <h3>Form Status:</h3>
        <p>{{ userProfileForm.status }}</p>
        <h3>Is Form Touched?:</h3>
        <p>{{ userProfileForm.touched }}</p>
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
    input[type="number"],
    select {
      width: calc(100% - 22px); /* Account for padding and border */
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 1em;
    }
    .error-message {
      color: #d9534f;
      font-size: 0.9em;
      margin-top: 5px;
      font-weight: bold;
    }
    .phone-entry {
      display: flex;
      gap: 15px;
      align-items: flex-end;
      margin-bottom: 15px;
      padding: 10px;
      border: 1px dashed #b1d8e1;
      border-radius: 6px;
      background-color: #eaf6f9;
    }
    .phone-entry .form-group {
      flex: 1;
      margin-bottom: 0;
    }
    .phone-entry button {
      flex-shrink: 0;
      padding: 8px 12px;
      cursor: pointer;
      border-radius: 4px;
      font-size: 0.9em;
    }
    .add-btn, .submit-btn {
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
    .add-btn:hover, .submit-btn:hover {
      background-color: #4cae4c;
    }
    .submit-btn:disabled {
      background-color: #cccccc;
      cursor: not-allowed;
    }
    .remove-btn {
      background-color: #d9534f;
      color: white;
      border: none;
      padding: 8px 12px;
    }
    .remove-btn:hover {
      background-color: #c9302c;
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
      white-space: pre-wrap; /* Allows text to wrap */
      word-wrap: break-word; /* Breaks long words */
    }
  `]
})
export class ComplexUserFormComponent implements OnInit {
  userProfileForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.userProfileForm = this.fb.group({
      personalDetails: this.fb.group({
        firstName: ['', [Validators.required, Validators.minLength(2)]],
        lastName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]]
      }),
      contact: this.fb.group({
        street: [''],
        city: [''],
        zipCode: ['']
      }),
      phoneNumbers: this.fb.array([
        this.createPhoneNumberGroup()
      ])
    });

    this.userProfileForm.valueChanges.subscribe(value => {
      // console.log('Form Value Changed:', value);
    });

    this.userProfileForm.statusChanges.subscribe(status => {
      // console.log('Form Status Changed:', status);
    });
  }

  // Removed the 'f' getter, replaced with specific getters for clarity in template
  // This helper function gets a control from the 'personalDetails' FormGroup
  getPersonalDetailsControl(controlName: string): AbstractControl | null {
    return (this.userProfileForm.get('personalDetails') as FormGroup).get(controlName);
  }

  get phoneNumbers(): FormArray {
    return this.userProfileForm.get('phoneNumbers') as FormArray;
  }

  createPhoneNumberGroup(): FormGroup {
    return this.fb.group({
      type: ['Mobile', Validators.required],
      number: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]]
    });
  }

  addPhoneNumber(): void {
    this.phoneNumbers.push(this.createPhoneNumberGroup());
  }

  removePhoneNumber(index: number): void {
    this.phoneNumbers.removeAt(index);
  }

  onSubmit(): void {
    this.userProfileForm.markAllAsTouched();

    if (this.userProfileForm.valid) {
      console.log('Form Submitted!', this.userProfileForm.value);
      alert('Form Submitted Successfully! Check console for data.');
    } else {
      console.log('Form is invalid. Please check errors.');
    }
  }

  resetForm(): void {
    this.userProfileForm.reset({
      personalDetails: {
        firstName: '',
        lastName: '',
        email: ''
      },
      contact: {
        street: '',
        city: '',
        zipCode: ''
      },
      phoneNumbers: []
    });
    this.phoneNumbers.push(this.createPhoneNumberGroup()); // Add one default phone number back
  }
}