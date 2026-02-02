import { TestBed, ComponentFixture } from '@angular/core/testing';
import { HistoricoComponent } from './historico.component';

describe('HistoricoComponent', () => {
  let fixture: ComponentFixture<HistoricoComponent>;
  let component: HistoricoComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoricoComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HistoricoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should be an instance of HistoricoComponent', () => {
    expect(component instanceof HistoricoComponent).toBe(true);
  });

  it('should have component definition (Ivy) with the correct selector', () => {
    const cmpDef = (HistoricoComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    // selectors is an array of arrays like [['app-historico']]
    expect(cmpDef.selectors).toEqual([['app-historico']]);
  });

  it('should be declared as standalone component in the compiled definition', () => {
    const cmpDef = (HistoricoComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(cmpDef.standalone).toBe(true);
  });

  it('compiled template should exist', () => {
    const cmpDef = (HistoricoComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(cmpDef.template).toBeDefined();
  });
});
