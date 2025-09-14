import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { inject, Injectable } from '@angular/core';

// Assuming you have a service to fetch user data
import { UserService } from '../../../services/user.service';
import { loadUsers, loadUsersSuccess, loadUsersFailure } from './users.action';

@Injectable()
export class UserEffects {
   // Use inject() to initialize properties immediately
  private actions$ = inject(Actions);
  private userService = inject(UserService);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadUsers),
      mergeMap(() =>
        this.userService.getUsers().pipe(
          map(users => loadUsersSuccess({ users })),
          catchError(error => of(loadUsersFailure({ error })))
        )
      )
    )
  );

  // The constructor is now empty as dependencies are injected above
  constructor() {}
}
