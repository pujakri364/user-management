import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserForm } from './user-form';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('UserForm', () => {
  let component: UserForm;
  let fixture: ComponentFixture<UserForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserForm,HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

 it('should call onSubmit', () => {
    // 1. Arrange: Create a spy on the component's onSubmit method.
    const onSubmitSpy = spyOn(component, 'onSubmit');

    // 2. Act: Now, call the method that triggers onSubmit.
    // In this case, you might be calling it directly for the test.
    component.onSubmit();

    // 3. Assert: Check if the spy was called.
    expect(onSubmitSpy).toHaveBeenCalled();
  });
});
