import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrationsListPage } from './registrations-list.page';

describe('RegistrationsListPage', () => {
  let component: RegistrationsListPage;
  let fixture: ComponentFixture<RegistrationsListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrationsListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
