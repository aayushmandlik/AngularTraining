// app/home/home.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-blue-100 rounded-lg shadow-md">
      <h2 class="text-3xl font-bold text-blue-800 mb-4">Welcome to Standalone Shared Features Demo!</h2>
      <p class="text-lg text-blue-700">Navigate to "Demo Shared Features" to see reusable components, pipes, and directives in action without NgModules.</p>
    </div>
  `,
  styles: []
})
export class HomeComponent { }