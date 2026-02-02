import { TestBed, ComponentFixture } from '@angular/core/testing';
import { CrearContaComponent } from './crear-conta.component';


describe('CrearContaComponent', () => {
  let fixture: ComponentFixture<CrearContaComponent>;
  let component: CrearContaComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearContaComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CrearContaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have the selector "app-crear-conta" in compiled metadata', () => {
    const cmpDef = (CrearContaComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    const selectors = (cmpDef && cmpDef.selectors) || [];
    const selector = Array.isArray(selectors) && selectors[0] ? selectors[0][0] : undefined;
    expect(selector).toBe('app-crear-conta');
  });

  it('should be marked as standalone', () => {
    const cmpDef = (CrearContaComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect((cmpDef as any).standalone).toBe(true);
  });
});
