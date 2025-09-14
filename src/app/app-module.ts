import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { Card } from 'primeng/card';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Login } from './login/login';
import { App } from './app';
import { UserManagementDashboard } from './user-management-dashboard/user-management-dashboard';
import { BrowserModule } from '@angular/platform-browser';


@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    BrowserModule,
    App,
    Login,
    UserManagementDashboard,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    Card
  ]
})
export class AppModule { }
