import { TestBed, ComponentFixture } from '@angular/core/testing';
import { SupportComponent } from './support.component';

describe('SupportComponent', () => {
  let fixture: ComponentFixture<SupportComponent>;
  let component: SupportComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SupportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create the component', () => {
  //   expect(component).toBeTruthy();
  // });

  it('should be a standalone component', () => {
    const cmpDef = (SupportComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(cmpDef.standalone).toBe(true);
  });

  it('should have the selector "app-support"', () => {
    const cmpDef = (SupportComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(cmpDef.selectors).toEqual([['app-support']]);
  });

  // it('should render a host element with tag name "app-support"', () => {
  //   const hostEl: HTMLElement = fixture.nativeElement;
  //   expect(hostEl).toBeTruthy();
  //   expect(hostEl.tagName.toLowerCase()).toBe('app-support');
  // });
});
