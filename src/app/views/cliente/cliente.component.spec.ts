import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ClienteComponent } from './cliente.component';

describe('ClienteComponent', () => {
  let fixture: ComponentFixture<ClienteComponent>;
  let component: ClienteComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ClienteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have the selector "app-cliente" in its Ivy definition', () => {
    const cmpDef = (ClienteComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    // selectors is usually an array of arrays like [['app-cliente']]
    const selectors = cmpDef.selectors;
    expect(Array.isArray(selectors)).toBe(true);
    const firstSelector = selectors?.[0]?.[0];
    expect(firstSelector).toBe('app-cliente');
  });

  it('should be a standalone component', () => {
    const cmpDef = (ClienteComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(cmpDef.standalone).toBe(true);
  });

  // it('should render with host element tag matching the selector', () => {
  //   const hostTag = fixture.nativeElement && fixture.nativeElement.tagName
  //     ? fixture.nativeElement.tagName.toLowerCase()
  //     : null;
  //   expect(hostTag).toBe('app-cliente');
  // });
});
