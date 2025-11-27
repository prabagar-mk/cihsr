import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScanListPage } from './scan-list.page';

describe('ScanListPage', () => {
  let component: ScanListPage;
  let fixture: ComponentFixture<ScanListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ScanListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
