import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrintIndividualBadgePage } from './print-individual-badge.page';

describe('PrintIndividualBadgePage', () => {
  let component: PrintIndividualBadgePage;
  let fixture: ComponentFixture<PrintIndividualBadgePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PrintIndividualBadgePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
