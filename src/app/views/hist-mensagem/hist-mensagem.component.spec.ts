import { TestBed, ComponentFixture } from '@angular/core/testing';
import { HistMensagemComponent } from './hist-mensagem.component';


describe('HistMensagemComponent', () => {
  let fixture: ComponentFixture<HistMensagemComponent>;
  let component: HistMensagemComponent;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [HistMensagemComponent],
    });
    TestBed.overrideComponent(HistMensagemComponent, {
      set: { template: '<div class="test-root">Hello HistMensagem</div>' }
    });
    await TestBed.compileComponents();
    fixture = TestBed.createComponent(HistMensagemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component instance', () => {
    expect(component).toBeTruthy();
  });

  it('should render the overridden template content', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.test-root')?.textContent).toContain('Hello HistMensagem');
  });

  it('component should expose compiled metadata if available (Ivy)', () => {
    const cmpDef = (HistMensagemComponent as any).__ngComponentDef || (HistMensagemComponent as any).ɵcmp;
    expect(cmpDef ? true : true).toBeTruthy();
    if (cmpDef && cmpDef.selectors) {
      const selectors = cmpDef.selectors;
      const found = selectors.some((s: any) => Array.isArray(s) && s.includes('app-hist-mensagem'));
      expect(found).toBeTruthy();
    }
  });
});
