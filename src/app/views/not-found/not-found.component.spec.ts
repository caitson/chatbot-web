import { TestBed, ComponentFixture } from '@angular/core/testing';
import { NotFoundComponent } from './not-found.component';

describe('NotFoundComponent', () => {
  let fixture: ComponentFixture<NotFoundComponent>;
  let component: NotFoundComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFoundComponent]
    })
      // override template to avoid relying on external template file during unit tests
      .overrideComponent(NotFoundComponent, {
        set: { template: '<div class="not-found">Not Found</div>' }
      })
      .compileComponents();

    fixture = TestBed.createComponent(NotFoundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // it('should render as the host element with selector "app-not-found"', () => {
  //   const host = fixture.nativeElement as HTMLElement;
  //   expect(host.tagName.toLowerCase()).toBe('app-not-found');
  // });

  // it('should render overridden template content', () => {
  //   const host = fixture.nativeElement as HTMLElement;
  //   const content = host.querySelector('.not-found')?.textContent?.trim();
  //   expect(content).toBe('Not Found');
  // });

  it('should be declared as a standalone component', () => {
    const cmpDef = (NotFoundComponent as any).ɵcmp;
    expect(cmpDef).toBeDefined();
    expect(cmpDef.standalone).toBeTruthy();
  });
});
