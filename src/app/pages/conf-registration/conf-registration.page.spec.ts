import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfRegistrationPage } from './conf-registration.page';

describe('ConfRegistrationPage', () => {
  let component: ConfRegistrationPage;
  let fixture: ComponentFixture<ConfRegistrationPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfRegistrationPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
