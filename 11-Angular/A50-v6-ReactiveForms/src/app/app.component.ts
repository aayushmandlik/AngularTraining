// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router'; // <--- REMOVE THIS LINE

// Import your example components (these should already be standalone: true)
import { FormControlExampleComponent } from './form-control-example/form-control-example.component';
import { FormGroupExampleComponent } from './form-group-example/form-group-example.component';
import { FormBuilderExampleComponent } from './form-builder-example/form-builder-example.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    // RouterModule, // <--- REMOVE OR COMMENT OUT THIS LINE
    FormControlExampleComponent,
    FormGroupExampleComponent,
    FormBuilderExampleComponent
  ],
  template: `
    <header>
      <h1>Angular 16 Reactive Forms Examples (Standalone)</h1>
    </header>
    <main>
      <app-form-control-example></app-form-control-example>
      <hr>
      <app-form-group-example></app-form-group-example>
      <hr>
      <app-form-builder-example></app-form-builder-example>
    </main>
  `,
  styles: [`
    main { padding: 20px; font-family: Arial, sans-serif; }
    h1 { color: #3f51b5; }
    h2 { color: #00796b; margin-top: 30px; }
    hr { margin: 40px 0; border-color: #eee; }
  `]
})
export class AppComponent {
  // Your app component logic
}