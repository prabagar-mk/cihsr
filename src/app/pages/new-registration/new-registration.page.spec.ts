import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewRegistrationPage } from './new-registration.page';

describe('NewRegistrationPage', () => {
  let component: NewRegistrationPage;
  let fixture: ComponentFixture<NewRegistrationPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NewRegistrationPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
