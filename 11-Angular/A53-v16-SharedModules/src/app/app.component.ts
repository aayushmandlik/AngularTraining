// app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true, // This is a standalone component
  imports: [CommonModule, RouterOutlet, RouterLink], // RouterOutlet and RouterLink are imported directly
  template: `
    <nav class="p-4 bg-indigo-700 text-white shadow-md">
      <ul class="flex space-x-4">
        <li><a routerLink="/" class="hover:underline">Home</a></li>
        <li><a routerLink="/shared-features" class="hover:underline">Demo Shared Features</a></li>
      </ul>
    </nav>
    <div class="container mx-auto p-6">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'angular-standalone-shared';
}
