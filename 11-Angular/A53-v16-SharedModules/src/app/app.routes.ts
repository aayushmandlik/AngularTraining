// app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SharedFeaturesDemoComponent } from './shared-features-demo/shared-features-demo.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'shared-features', component: SharedFeaturesDemoComponent },
  { path: '**', redirectTo: '' } // Redirect any unknown path to home
];