import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlgNewConnexionComponent } from './dlg-new-connexion.component';

describe('DlgNewConnexionComponent', () => {
  let component: DlgNewConnexionComponent;
  let fixture: ComponentFixture<DlgNewConnexionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DlgNewConnexionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DlgNewConnexionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
