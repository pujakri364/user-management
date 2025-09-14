import { createSelector } from '@ngrx/store';
import * as fromUsers from './users.reducer';

// Destructure the generated selectors directly from the usersFeature object.
// This now includes the selectors from the entity adapter via `extraSelectors`.
export const {
  selectUsersState,
  selectIds,
  selectEntities,
  selectAll,
  selectTotal,
  selectLoading,
  selectError,
} = fromUsers.usersFeature;

// 3. Define specific selectors for components.
export const selectAllUsers = selectAll; // selectAll is now a valid selector

