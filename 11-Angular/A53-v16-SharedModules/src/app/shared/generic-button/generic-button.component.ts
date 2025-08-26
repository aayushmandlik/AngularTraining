// app/shared/generic-button/generic-button.component.ts
// This is an example of a reusable standalone component.
// It is NOT part of an NgModule.
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common'; // Needed for standalone components

@Component({
  selector: 'app-generic-button',
  standalone: true, // Mark as standalone
  imports: [CommonModule],
  template: `
    <button
      (click)="onClick.emit()"
      [ngClass]="getButtonClasses()"
      class="py-2 px-4 rounded-md font-semibold transition duration-300 ease-in-out"
    >
      {{ label }}
    </button>
  `,
  styles: [
    `
      .btn-primary { background-color: #6B46C1; color: white; }
      .btn-primary:hover { background-color: #553C9A; }
      .btn-secondary { background-color: #E2E8F0; color: #2D3748; }
      .btn-secondary:hover { background-color: #CBD5E0; }
    `
  ]
})
export class GenericButtonComponent {
  @Input() label: string = 'Click Me';
  @Input() type: 'primary' | 'secondary' = 'primary';
  @Output() onClick = new EventEmitter<void>();

  getButtonClasses() {
    return this.type === 'primary' ? 'btn-primary' : 'btn-secondary';
  }
}