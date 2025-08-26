// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from './user.service';
import { CapitalizePipe } from './capitalize.pipe';
import { BorderDirective } from './border.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CapitalizePipe,     //  make sure the pipe is imported
    BorderDirective     //  import the directive
  ],
  template: `
    <h2>User List</h2>

    <!-- ngIf -->
    <p *ngIf="users.length > 0">Total Users: {{ users.length }}</p>

    <!-- ngFor + ngClass + ngStyle + Pipe + Directive -->
    <div *ngFor="let user of users" appBorder
         [ngClass]="{ 'active-user': user.active, 'inactive-user': !user.active }"
         [ngStyle]="{ 'color': user.active ? 'green' : 'red' }">

      <strong>Name:</strong> {{ user.name | capitalize }} <br />
      <strong>Status:</strong> {{ user.active ? 'Active' : 'Inactive' }}
    </div>
  `,
  styles: [`
    .active-user {
      background-color: #e0ffe0;
    }
    .inactive-user {
      background-color: #ffe0e0;
    }
  `]
})
export class AppComponent implements OnInit {
  users: any[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.users = this.userService.getUsers();
  }
}
