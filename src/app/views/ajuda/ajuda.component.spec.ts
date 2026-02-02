import { TestBed, ComponentFixture } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { AjudaComponent } from './ajuda.component';

describe('AjudaComponent', () => {
  let fixture: ComponentFixture<AjudaComponent>;
  let component: AjudaComponent;
  let debugEl: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AjudaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AjudaComponent);
    component = fixture.componentInstance;
    debugEl = fixture.debugElement;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should be instance of AjudaComponent', () => {
    expect(component).toBeInstanceOf(AjudaComponent);
  });

  it('should have the component selector "app-ajuda" in compiled metadata (Ivy)', () => {
    const cmpDef = (AjudaComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(cmpDef.selectors).toBeDefined();
    const selectors = (cmpDef.selectors as any[]).map((s: any[]) => s.join(''));
    expect(selectors).toContain('app-ajuda');
  });
});
