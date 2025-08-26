// src/main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
// import { provideRouter } from '@angular/router'; // REMOVE THIS
// import { routes } from './app/app.routes';     // REMOVE THIS
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

bootstrapApplication(AppComponent, {
  providers: [
    // provideRouter(routes), // REMOVE OR COMMENT OUT THIS LINE
    importProvidersFrom(ReactiveFormsModule) // Keep this for forms
  ]
}).catch(err => console.error(err));


// // src/main.ts (Example of providing ReactiveFormsModule globally)
// import { bootstrapApplication } from '@angular/platform-browser';
// import { AppComponent } from './app/app.component';

// import { routes } from './app/app.routes'; // Assuming you have an app.routes.ts
// import { importProvidersFrom } from '@angular/core';
// import { ReactiveFormsModule } from '@angular/forms';

// bootstrapApplication(AppComponent, {
//   providers: [
//     provideRouter(routes),
//     importProvidersFrom(ReactiveFormsModule) // Import ReactiveFormsModule globally
//   ]
// }).catch(err => console.error(err));

// // Alternatively, for a specific component:
// // @Component({
// //   selector: 'app-my-form',
// //   standalone: true,
// //   imports: [CommonModule, ReactiveFormsModule], // Import here
// //   templateUrl: './my-form.component.html',
// //   styleUrls: ['./my-form.component.css']
// // })


