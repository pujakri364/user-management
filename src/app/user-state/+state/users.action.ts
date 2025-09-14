import { createAction, props } from '@ngrx/store';
import { User } from '../../../user.model';

export const loadUsers = createAction('[User/API] Load Users');
export const loadUsersSuccess = createAction('[User/API] Load Users Success', props<{ users: User[] }>());
export const loadUsersFailure = createAction('[User/API] Load Users Failure', props<{ error: any }>());

export const addUser = createAction('[User/Dashboard] Add User', props<{ user: Omit<User, 'id'> }>());
export const addUserSuccess = createAction('[User/API] Add User Success', props<{ user: User }>());

export const updateUser = createAction('[User/Dashboard] Update User', props<{ user: User }>());
export const updateUserSuccess = createAction('[User/API] Update User Success', props<{ user: User }>());

export const deleteUser = createAction('[User/Dashboard] Delete User', props<{ userId: number }>());
export const deleteUserSuccess = createAction('[User/API] Delete User Success', props<{ userId: number }>());
