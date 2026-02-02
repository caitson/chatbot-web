import { TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';


describe('HomeComponent', () => {
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [HomeComponent]
    });

    // Override external template/style to avoid loading files during tests
    TestBed.overrideComponent(HomeComponent, {
      set: {
        template: `<div class="home-root">Home Component</div>`,
        styles: []
      }
    });

    await TestBed.compileComponents();
  });

  it('should create the component instance', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render overridden template content', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.home-root')?.textContent).toContain('Home Component');
  });

  it('should have component metadata (selector and standalone)', () => {
    const cmpDef = (HomeComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(Array.isArray(cmpDef.selectors)).toBe(true);
    // selectors is typically like [['app-home']]
    const hasAppHome = cmpDef.selectors.some((s: any) => Array.isArray(s) && s.includes('app-home'));
    expect(hasAppHome).toBe(true);
    expect(cmpDef.standalone).toBe(true);
  });
});
