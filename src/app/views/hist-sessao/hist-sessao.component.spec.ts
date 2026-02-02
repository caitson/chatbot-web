import { TestBed, ComponentFixture } from '@angular/core/testing';
import { HistSessaoComponent } from './hist-sessao.component';

describe('HistSessaoComponent', () => {
  let fixture: ComponentFixture<HistSessaoComponent>;
  let component: HistSessaoComponent;
  let hostElement: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistSessaoComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HistSessaoComponent);
    component = fixture.componentInstance;
    hostElement = fixture.nativeElement as HTMLElement;
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  // it('should render with the correct selector as host element', () => {
  //   // The host element's tag name should match the selector 'app-hist-sessao'
  //   expect(hostElement.nodeName.toLowerCase()).toBe('app-hist-sessao');
  // });

  it('should run change detection without errors', () => {
    expect(() => fixture.detectChanges()).not.toThrow();
  });
});
