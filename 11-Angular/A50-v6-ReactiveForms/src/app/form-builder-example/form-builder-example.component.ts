// src/app/form-builder-example/form-builder-example.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';

@Component({
  selector: 'app-form-builder-example',
  standalone: true, // <--- **THIS MUST BE EXACTLY 'standalone: true'**
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>FormBuilder Example</h2>
    <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
      <div class="form-group">
        <label for="productName">Product Name:</label>
        <input type="text" id="productName" formControlName="productName">
        <div *ngIf="productForm.get('productName')?.invalid && (productForm.get('productName')?.dirty || productForm.get('productName')?.touched)" class="error-message">
          <div *ngIf="productForm.get('productName')?.errors?.['required']">Product Name is required.</div>
          <div *ngIf="productForm.get('productName')?.errors?.['minlength']">Product Name must be at least 5 characters.</div>
        </div>
      </div>

      <div class="form-group">
        <label for="price">Price:</label>
        <input type="number" id="price" formControlName="price">
        <div *ngIf="productForm.get('price')?.invalid && (productForm.get('price')?.dirty || productForm.get('price')?.touched)" class="error-message">
          <div *ngIf="productForm.get('price')?.errors?.['required']">Price is required.</div>
          <div *ngIf="productForm.get('price')?.errors?.['min']">Price must be positive.</div>
        </div>
      </div>

      <h3>Tags: <button type="button" (click)="addTag()">Add Tag</button></h3>
      <div formArrayName="tags">
        <div *ngFor="let tagControl of tags.controls; let i = index" class="form-group tag-item">
          <input type="text" [formControlName]="i" placeholder="Tag #{{i + 1}}">
          <button type="button" (click)="removeTag(i)">Remove</button>
        </div>
      </div>

      <button type="submit" [disabled]="productForm.invalid">Save Product</button>
    </form>

    <h3>Form Value:</h3>
    <pre>{{ productForm.value | json }}</pre>
    <h3>Form Status:</h3>
    <p>{{ productForm.status }}</p>
  `,
  styles: [`
    .form-group { margin-bottom: 15px; }
    input { padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
    .error-message { color: red; font-size: 0.8em; margin-top: 5px; }
    .tag-item { display: flex; align-items: center; gap: 10px; margin-bottom: 5px; }
  `]
})
export class FormBuilderExampleComponent implements OnInit {
  productForm!: FormGroup;

  // 1. Inject FormBuilder
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // 2. Use FormBuilder to create the FormGroup
    this.productForm = this.fb.group({
      productName: ['', [Validators.required, Validators.minLength(5)]], // [initialValue, validators]
      price: [0, [Validators.required, Validators.min(0.01)]],
      // 3. Create a FormArray using FormBuilder
      tags: this.fb.array([this.fb.control('defaultTag')]) // Initial tag
    });
  }

  // Helper getter for easy access to the 'tags' FormArray
  get tags() {
    return this.productForm.get('tags') as FormArray;
  }

  addTag(): void {
    this.tags.push(this.fb.control('')); // Add a new empty FormControl to the FormArray
  }

  removeTag(index: number): void {
    this.tags.removeAt(index); // Remove a FormControl from the FormArray
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      console.log('Product Form Submitted!', this.productForm.value);
      alert('Product Form Submitted! Check console for data.');
      this.productForm.reset();
      // Optionally clear tags or reset to an initial state after reset()
      while (this.tags.length !== 0) {
        this.tags.removeAt(0);
      }
      this.tags.push(this.fb.control('defaultTag')); // Add back default tag if desired
    } else {
      console.log('Product Form is invalid.');
      this.productForm.markAllAsTouched();
    }
  }
}