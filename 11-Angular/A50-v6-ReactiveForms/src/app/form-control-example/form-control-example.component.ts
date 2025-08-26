// src/app/form-control-example/form-control-example.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-control-example',
  standalone: true, // <--- **THIS LINE IS CRUCIAL** - Must be exactly 'standalone: true'
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>FormControl Example</h2>
    <form>
      <div class="form-group">
        <label for="username">Username:</label>
        <input type="text" id="username" [formControl]="usernameControl">
        <div *ngIf="usernameControl.invalid && (usernameControl.dirty || usernameControl.touched)" class="error-message">
          <div *ngIf="usernameControl.errors?.['required']">
            Username is required.
          </div>
          <div *ngIf="usernameControl.errors?.['minlength']">
            Username must be at least 3 characters long.
          </div>
        </div>
      </div>

      <p>Control Value: {{ usernameControl.value }}</p>
      <p>Control Status: {{ usernameControl.status }}</p>
      <p>Control Touched: {{ usernameControl.touched }}</p>
      <p>Control Dirty: {{ usernameControl.dirty }}</p>

      <button type="button" (click)="setValue()">Set Value</button>
      <button type="button" (click)="resetValue()">Reset Value</button>
    </form>
  `,
  styles: [`
    .form-group { margin-bottom: 15px; }
    input { padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
    .error-message { color: red; font-size: 0.8em; margin-top: 5px; }
  `]
})
export class FormControlExampleComponent implements OnInit {
  usernameControl = new FormControl('');

  ngOnInit(): void {
    this.usernameControl.addValidators([Validators.required, Validators.minLength(3)]);
    this.usernameControl.valueChanges.subscribe(value => {
      console.log('Username changed to:', value);
    });
    this.usernameControl.statusChanges.subscribe(status => {
      console.log('Username status:', status);
    });
  }

  setValue(): void {
    this.usernameControl.setValue('AngularUser');
  }

  resetValue(): void {
    this.usernameControl.reset('');
  }
}