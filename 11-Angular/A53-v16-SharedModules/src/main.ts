// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

// This is the entry point for your standalone application.
// We provide the router here.
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes) // Provide the router with your defined routes
  ]
}).catch(err => console.error(err));