import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrintCertificatePage } from './print-certificate.page';

describe('PrintCertificatePage', () => {
  let component: PrintCertificatePage;
  let fixture: ComponentFixture<PrintCertificatePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PrintCertificatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
