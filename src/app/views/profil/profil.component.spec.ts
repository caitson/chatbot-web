import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfilComponent } from './profil.component';

describe('ProfilComponent', () => {
  let fixture: ComponentFixture<ProfilComponent>;
  let component: ProfilComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfilComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // it('should have the correct class name', () => {
  //   expect(component.constructor.name).toBe('ProfilComponent');
  // });

  it('should render a host element', () => {
    const host = fixture.nativeElement as HTMLElement;
    expect(host).toBeDefined();
    expect(host instanceof HTMLElement).toBe(true);
  });

  it('should run change detection without errors', () => {
    expect(() => fixture.detectChanges()).not.toThrow();
  });
});
