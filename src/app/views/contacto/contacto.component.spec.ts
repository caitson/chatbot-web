import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ContactoComponent } from './contacto.component';

describe('ContactoComponent', () => {
  let fixture: ComponentFixture<ContactoComponent>;
  let component: ContactoComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactoComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should run change detection without errors', () => {
    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('should be a standalone component and have the expected selector', () => {
    const cmpDef: any = (ContactoComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(cmpDef.standalone).toBeTruthy();
    // selectors is an array of selector arrays, e.g. [['app-contacto']]
    const selectors = cmpDef.selectors || [];
    const flatSelectors = selectors.flat?.() ?? selectors.reduce((acc: string[], s: any[]) => acc.concat(s), []);
    expect(flatSelectors).toContain('app-contacto');
  });
});
