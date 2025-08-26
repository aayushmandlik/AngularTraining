// import { CanActivateFn } from '@angular/router';
// import { Router } from '@angular/router';
// import { inject } from '@angular/core';

// export const authGuard: CanActivateFn = (route, state) => {
//   const router = inject(Router);
//   const isLoggedIn = localStorage.getItem('auth') === 'true';
//   if (!isLoggedIn) {
//     router.navigate(['/login']);
//   }
//   return isLoggedIn;
// };

import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const isLoggedIn = localStorage.getItem('auth') === 'true';
    if (!isLoggedIn) {
      this.router.navigate(['/login']);
    }
    return isLoggedIn;
  }
}