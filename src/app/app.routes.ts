import { Routes } from '@angular/router';
import { Login } from './login/login';
import { UserManagementDashboard } from './user-management-dashboard/user-management-dashboard';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { usersFeature } from './user-state/+state/users.reducer';
import { UserEffects } from './user-state/+state/users-effects';

export const routes: Routes = [
    {path:'',component:Login},
   {
    path: 'user-management-dashboard',
    component: UserManagementDashboard,
    providers: [
      provideState(usersFeature),
      provideEffects([UserEffects]),
    ],
  }
];
