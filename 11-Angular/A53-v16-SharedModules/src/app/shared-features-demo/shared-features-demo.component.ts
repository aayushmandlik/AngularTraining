// app/shared-features-demo/shared-features-demo.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// --- DIRECTLY IMPORTING Standalone Shared Components, Pipes, Directives ---
import { GenericButtonComponent } from '../shared/generic-button/generic-button.component';
import { TruncatePipe } from '../shared/pipes/truncate.pipe';
import { HighlightDirective } from '../shared/directives/highlight.directive';

@Component({
  selector: 'app-shared-features-demo',
  standalone: true, // This is a standalone component
  imports: [
    CommonModule,
    // Directly import the standalone shared components, pipes, and directives
    GenericButtonComponent,
    TruncatePipe,
    HighlightDirective
  ],
  template: `
    <div class="p-6 bg-emerald-100 rounded-lg shadow-md">
      <h2 class="text-3xl font-bold text-emerald-800 mb-4">Demonstrating Shared Features (Standalone)</h2>

      <p class="text-lg text-emerald-700 mb-4">
        Below are components, pipes, and directives directly imported and used,
        without a traditional \`SharedModule\` NgModule.
      </p>

      <div class="mb-6 border p-4 rounded-md bg-emerald-50">
        <h3 class="text-xl font-semibold mb-2">1. Generic Button Component</h3>
        <app-generic-button label="Primary Action" type="primary" (onClick)="onPrimaryClick()"></app-generic-button>
        <app-generic-button label="Secondary Action" type="secondary" (onClick)="onSecondaryClick()" class="ml-4"></app-generic-button>
      </div>

      <div class="mb-6 border p-4 rounded-md bg-emerald-50">
        <h3 class="text-xl font-semibold mb-2">2. Truncate Pipe</h3>
        <p class="text-md text-emerald-600">Original text: "{{ longText }}"</p>
        <p class="text-md text-emerald-600">Truncated (limit 30): "{{ longText | truncate:30 }}"</p>
        <p class="text-md text-emerald-600">Truncated (limit 15, custom ellipsis): "{{ longText | truncate:15:'...' }}"</p>
      </div>

      <div class="mb-6 border p-4 rounded-md bg-emerald-50">
        <h3 class="text-xl font-semibold mb-2">3. Highlight Directive</h3>
        <p appHighlight highlightColor="lightblue" class="p-2 border rounded-md inline-block cursor-pointer">
          Hover over this text to highlight it with blue!
        </p>
        <p appHighlight class="p-2 border rounded-md inline-block ml-4 cursor-pointer">
          Hover over this text to highlight it with default yellow!
        </p>
      </div>
    </div>
  `,
  styles: []
})
export class SharedFeaturesDemoComponent {
  longText = 'This is a very long piece of text that needs to be truncated for display purposes in various parts of the application.';

  onPrimaryClick() {
    alert('Primary button clicked!');
  }

  onSecondaryClick() {
    alert('Secondary button clicked!');
  }
}