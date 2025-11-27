import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrantDetailsModalPage } from './registrant-details-modal.page';

describe('RegistrantDetailsModalPage', () => {
  let component: RegistrantDetailsModalPage;
  let fixture: ComponentFixture<RegistrantDetailsModalPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrantDetailsModalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
