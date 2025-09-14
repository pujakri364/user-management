import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, createFeature } from '@ngrx/store';
import { User } from '../../../user.model';
import * as UsersActions from './users.action';

// 1. Define the state interface
export interface UsersState extends EntityState<User> {
  loading: boolean;
  error: any | null;
}

// 2. Create the entity adapter
export const adapter: EntityAdapter<User> = createEntityAdapter<User>();

// 3. Define the initial state
export const initialState: UsersState = adapter.getInitialState({
  loading: false,
  error: null,
});

// 4. Create the feature object with the reducer and extra selectors
export const usersFeature = createFeature({
  name: 'users', // This is your feature key
  reducer: createReducer(
    initialState,
    on(UsersActions.loadUsers, (state) => ({ ...state, loading: true, error: null })),
    on(UsersActions.loadUsersSuccess, (state, { users }) =>
      adapter.setAll(users, { ...state, loading: false })
    ),
    on(UsersActions.loadUsersFailure, (state, { error }) => ({ ...state, loading: false, error })),
    on(UsersActions.addUser, (state) => ({ ...state, loading: true })),
    on(UsersActions.addUserSuccess, (state, { user }) =>
      adapter.addOne(user, { ...state, loading: false })
    ),
    on(UsersActions.updateUser, (state) => ({ ...state, loading: true })),
    on(UsersActions.updateUserSuccess, (state, { user }) =>
      adapter.updateOne({ id: user.id, changes: user }, { ...state, loading: false })
    ),
    on(UsersActions.deleteUser, (state) => ({ ...state, loading: true })),
    on(UsersActions.deleteUserSuccess, (state, { userId }) =>
      adapter.removeOne(userId, { ...state, loading: false })
    )
  ),
  extraSelectors: ({ selectUsersState }) => ({
    // Use the entity adapter's getSelectors() method, passing the feature state selector
    ...adapter.getSelectors(selectUsersState),
  }),
});
