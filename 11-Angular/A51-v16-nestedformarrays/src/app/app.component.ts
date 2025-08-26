// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// No need for RouterModule here if you're not using <router-outlet> or routerLink

// Import our new complex form component
import { ComplexUserFormComponent } from './complex-user-form/complex-user-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ComplexUserFormComponent // Import the standalone form component
  ],
  template: `
    <header>
      <h1>Angular 16 Nested Forms & Form Arrays (Standalone)</h1>
    </header>
    <main>
      <app-complex-user-form></app-complex-user-form>
    </main>
  `,
  styles: [`
    main { padding: 20px; font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; }
    header { background-color: #f0f0f0; padding: 15px; border-bottom: 1px solid #ddd; text-align: center; }
    h1 { color: #3f51b5; margin-bottom: 20px; }
    h2 { color: #00796b; margin-top: 30px; border-bottom: 1px dashed #ccc; padding-bottom: 10px; }
    hr { margin: 40px 0; border: none; border-top: 1px dashed #eee; }
  `]
})
export class AppComponent {
  // Your app component logic
  welcomeMessage: string = 'Welcome to your Angular Reactive Forms Demo!';

  // A method to change the message
  changeMessage(): void {
    if (this.welcomeMessage === 'Welcome to your Angular Reactive Forms Demo!') {
      this.welcomeMessage = 'Explore the power of Angular Forms!';
    } else {
      this.welcomeMessage = 'Welcome to your Angular Reactive Forms Demo!';
    }
  }
}