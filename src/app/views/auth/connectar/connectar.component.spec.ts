import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ConnectarComponent } from './connectar.component';

describe('ConnectarComponent', () => {
  let fixture: ComponentFixture<ConnectarComponent>;
  let component: ConnectarComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConnectarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConnectarComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have a host element', () => {
    const host = fixture.nativeElement as HTMLElement;
    expect(host).toBeDefined();
  });

  it('should run change detection without throwing', () => {
    expect(() => fixture.detectChanges()).not.toThrow();
  });
});
