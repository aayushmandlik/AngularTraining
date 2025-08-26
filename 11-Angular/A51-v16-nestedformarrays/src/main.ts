// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
// Optional: If you want routing, also include:
// import { provideRouter } from '@angular/router';
// import { routes } from './app/app.routes'; // Make sure this file exists if you use it

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(ReactiveFormsModule), // Crucial for Reactive Forms
    // Optional: If you want routing, also include:
    // provideRouter(routes)
  ]
}).catch(err => console.error(err));