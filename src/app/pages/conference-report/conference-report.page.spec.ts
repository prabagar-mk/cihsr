import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceReportPage } from './conference-report.page';

describe('ConferenceReportPage', () => {
  let component: ConferenceReportPage;
  let fixture: ComponentFixture<ConferenceReportPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ConferenceReportPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
