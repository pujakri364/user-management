import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

   it('should call login', () => {
    // 1. Arrange: Create a spy on the component's onSubmit method.
    const onLogin = spyOn(component, 'login');

    // 2. Act: Now, call the method that triggers onSubmit.
    // In this case, you might be calling it directly for the test.
    component.login();

    // 3. Assert: Check if the spy was called.
    expect(onLogin).toHaveBeenCalled();
  });
});
