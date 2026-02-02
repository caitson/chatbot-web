import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlgNewSessionComponent } from './dlg-new-session.component';

describe('DlgNewSessionComponent', () => {
  let component: DlgNewSessionComponent;
  let fixture: ComponentFixture<DlgNewSessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DlgNewSessionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DlgNewSessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
