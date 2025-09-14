import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserManagementDashboard } from '../user-management-dashboard/user-management-dashboard';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule,
    ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
username = '';
      password = '';

      constructor(private router: Router) {}

      login(): void {
        // Mock authentication
        if (this.username === 'user' && this.password === 'password') {
          this.router.navigate(['/user-management-dashboard']);
        } else {
          alert('Invalid credentials');
        }
      }
}
