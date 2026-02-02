import { TestBed, ComponentFixture } from '@angular/core/testing';
import { EsSenhaComponent } from './es-senha.component';

describe('EsSenhaComponent', () => {
  let fixture: ComponentFixture<EsSenhaComponent>;
  let component: EsSenhaComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EsSenhaComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(EsSenhaComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // it('should render host element with the component selector tag', () => {
  //   fixture.detectChanges();
  //   const hostTag = (fixture.nativeElement as HTMLElement).tagName.toLowerCase();
  //   expect(hostTag).toBe('app-es-senha');
  // });

  it('should be a standalone component', () => {
    // Angular's compiled component metadata exposes ɵcmp with a standalone flag
    const cmpMeta = (EsSenhaComponent as any).ɵcmp;
    expect(cmpMeta && cmpMeta.standalone).toBeTruthy();
  });
});
