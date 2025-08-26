// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import our custom validation form component
import { CustomValidationFormComponent } from './custom-validation-form/custom-validation-form.component';

@Component({
  selector: 'app-root',
  standalone: true, // Make sure this is true for AppComponent
  imports: [
    CommonModule,
    CustomValidationFormComponent // Import the standalone form component here
  ],
  template: `
    <header>
      <h1>Angular 16 Custom & Async Validators (Standalone)</h1>
    </header>
    <main>
      <app-custom-validation-form></app-custom-validation-form>
    </main>
  `,
  styles: [`
    main { padding: 20px; font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; }
    header {
      background-color: #f0f0f0;
      padding: 15px;
      border-bottom: 1px solid #ddd;
      text-align: center;
      margin-bottom: 30px;
    }
    h1 { color: #3f51b5; margin-bottom: 10px; }
    p { margin-bottom: 15px; color: #666; }
    button {
      background-color: #007bff;
      color: white;
      border: none;
      padding: 8px 15px;
      border-radius: 5px;
      cursor: pointer;
      font-size: 0.9em;
      transition: background-color 0.3s ease;
    }
    button:hover {
      background-color: #0056b3;
    }
    h2 { color: #00796b; margin-top: 30px; border-bottom: 1px dashed #ccc; padding-bottom: 10px; }
    hr { margin: 40px 0; border: none; border-top: 1px dashed #eee; }
  `]
})
export class AppComponent {
  // AppComponent typically acts as a container; direct logic here might be minimal
  // unless it's managing global state or routing.
}