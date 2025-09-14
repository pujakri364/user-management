import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';

import { UserManagementDashboard } from './user-management-dashboard';
import { UserService } from '../../services/user.service';

describe('UserManagementDashboard', () => {
  let component: UserManagementDashboard;
  let fixture: ComponentFixture<UserManagementDashboard>;
  
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    userServiceSpy = jasmine.createSpyObj('UserService', ['getUsers']);
    await TestBed.configureTestingModule({
      imports: [UserManagementDashboard],
       providers: [
        // 2. Provide the mocked service to the test environment.
        { provide: UserService, useValue: userServiceSpy },
        // Provide the mock store with an initial state
        provideMockStore({ initialState: { userManagement: { users: [] } } }),
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserManagementDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getUsers on the userService', () => {
    // 3. Act: Call the method you want to test.
    component.loadUsers();

    // 4. Assert: Check if the spied method was called.
    expect(userServiceSpy.getUsers).toHaveBeenCalled();
  });
});
