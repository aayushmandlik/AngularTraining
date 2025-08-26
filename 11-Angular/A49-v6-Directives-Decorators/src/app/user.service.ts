// src/app/user.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  getUsers() {
    return [
      { name: 'Ramesh Babu', active: true },
      { name: 'Ravi Babu', active: false },
      { name: 'Hari ', active: true }
    ];
  }
}
