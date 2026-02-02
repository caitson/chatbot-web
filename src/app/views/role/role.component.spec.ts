import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoleComponent } from './role.component';

describe('RoleComponent', () => {
  let fixture: ComponentFixture<RoleComponent>;
  let component: RoleComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // it('should render the host element with selector "app-role"', () => {
  //   const host = fixture.nativeElement as HTMLElement;
  //   expect(host.nodeName.toLowerCase()).toBe('app-role');
  // });
});
