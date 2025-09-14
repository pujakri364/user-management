import { Component, EventEmitter, Input, NO_ERRORS_SCHEMA, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../user.model';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../services/user.service';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-user-form',
  imports: [CommonModule,FormsModule,ReactiveFormsModule,ButtonModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
  schemas:[NO_ERRORS_SCHEMA]
})
export class UserForm {
// @Input() user: User | null = null;
//   @Output() onSave = new EventEmitter<User>(); // <-- Emit the User object
//   @Output() onCancel = new EventEmitter<void>();

//   userForm!: FormGroup;

//   constructor(private fb: FormBuilder) {}

//   ngOnInit(): void {
//     this.userForm = this.fb.group({
//       id: [this.user?.id],
//       name: [this.user?.username, Validators.required],
//       email: [this.user?.email, [Validators.required, Validators.email]],
//     });
//   }

//   onSubmit(): void {
//     if (this.userForm.valid) {
//       this.onSave.emit(this.userForm.value);
//     }
//   }
@Input() user: User | null = null;
  @Output() onSave = new EventEmitter<User>();
  @Output() onCancel = new EventEmitter<void>();

  userForm!: FormGroup;
  jobRoles = ['tech', 'id', 'hr', 'manager']; // <-- Define roles

  constructor(private fb: FormBuilder, private http: HttpClient,private userService:UserService) {} // <-- Inject HttpClient

  ngOnInit(): void {
    this.userForm = this.fb.group({
      id: [this.user?.id,Validators.required],
      username: [this.user?.username, Validators.required],
      email: [this.user?.email, [Validators.required, Validators.email]],
      'jobRole': [this.user?.['jobRole'], Validators.required]
    });
  }

  onSubmit(): void {
     if (this.userForm.valid) {
      this.onSave.emit(this.userForm.value);
    }
  }
}
