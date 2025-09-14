import { Component } from '@angular/core';
// libs/user-dashboard/src/lib/user-dashboard.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { finalize, Observable, tap } from 'rxjs';
import { User } from '../../user.model';
import { addUser, deleteUser, loadUsers, updateUser } from '../user-state/+state/users.action';
import { Store } from '@ngrx/store';
import { UserForm } from '../user-form/user-form';
import { selectAllUsers } from '../user-state/+state/users-selectors';
import { HttpClientModule } from '@angular/common/http';
import { UserService } from '../../services/user.service';
import { CardModule } from 'primeng/card';


@Component({
  selector: 'app-user-management-dashboard',
  imports: [CommonModule,HttpClientModule,ReactiveFormsModule,CardModule,TableModule,ButtonModule,DialogModule,InputTextModule,RippleModule,
    ToastModule,UserForm
  ],
  templateUrl: './user-management-dashboard.html',
  styleUrl: './user-management-dashboard.scss'
})
export class UserManagementDashboard {
  users$: Observable<User[] | null>;

  // Properties to control the PrimeNG dialog for adding/editing
  showDialog = false;
  selectedUser: User | null = null;
  isEditMode = false;
  loading = false;

  constructor(private store: Store,private userService:UserService) {
    this.users$ = this.store.select(selectAllUsers);
     this.users$.subscribe(users => {
    console.log('Users emitted by selector:', users);
  });
  }

  ngOnInit(): void {
    //fetch all users
    this.loadUsers();
  }
  loadUsers(): void {
    this.loading = true;
    this.users$ = this.userService.getUsers()?.pipe(
      finalize(() => this.loading = false)
    );
  }

  openUserForm(user?: User): void {
    this.isEditMode = !!user;
    this.selectedUser = user ? { ...user } : null;
    this.showDialog = true;
  }

  saveUser(user: User): void {
    if (this.isEditMode) {
      this.userService.updateUser(user).pipe(
        tap(() => {
          this.showDialog = false;
          this.loadUsers(); // Reload the users list
        })
      ).subscribe();
    } else {
      this.userService.addUser(user).pipe(
        tap(() => {
          this.showDialog = false;
          this.loadUsers(); // Reload the users list
        })
      ).subscribe();
    }
  }

  deleteUser(id: number): void {
    // Add a confirmation dialog for better UX
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).pipe(
        tap(() => {
          this.loadUsers(); // Reload the users list after deletion
        })
      ).subscribe();
    }
  }

}
