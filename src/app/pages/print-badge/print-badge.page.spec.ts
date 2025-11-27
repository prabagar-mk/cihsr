import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrintBadgePage } from './print-badge.page';

describe('PrintBadgePage', () => {
  let component: PrintBadgePage;
  let fixture: ComponentFixture<PrintBadgePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PrintBadgePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
