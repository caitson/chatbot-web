import { HttpClientTestingModule } from '@angular/common/http/testing';
import { catchError } from 'rxjs';
import { Form } from "@angular/forms"
import { FormUtilisadorComponent } from "./form-utilisador.component"
import { ComponentFixture, TestBed } from "@angular/core/testing"
import { ToastrModule, ToastrService } from 'ngx-toastr';

class MockToastrService {

  toasrConfig = {
    enableHtml: true,
    closeButton: true,
    timeOut: 3000,
    positionClass: 'toast-top-right',
    preventDuplicates: true,
  };

  success = jest.fn((message?: string, title?: string, override?: any) => {});
  error = jest.fn((message?: string, title?: string, override?: any) => {});
  info = jest.fn((message?: string, title?: string, override?: any) => {});
  warning = jest.fn((message?: string, title?: string, override?: any) => {});
  clear = jest.fn((toastId?: number) => {});
  show = jest.fn((message?: string, title?: string, override?: any, type?: string) => {});
  remove = jest.fn((toastId: number) => {});
}

describe('FormUtilisadorComponent', ()=>{
  let fixture:  ComponentFixture<FormUtilisadorComponent>
  let component: FormUtilisadorComponent;
  let toastService: MockToastrService;

  beforeEach(()=>{
    toastService = new MockToastrService();
    fixture = TestBed.configureTestingModule({
      imports: [FormUtilisadorComponent, HttpClientTestingModule],
      providers: [{provide: ToastrService, useValue: toastService }]
    }).createComponent(FormUtilisadorComponent)
    component = fixture.componentInstance;
    fixture.detectChanges();
  })

  it('should create the component', ()=>{
    expect(component).toBeTruthy();
  })

  it('should have default values', ()=>{
    expect(component.showPassowrd).toBeFalsy();
    expect(component.userData).toBeUndefined();
  })

  // it('should call onClear and reset the form', ()=>{
  //   const authService = component.authSerivice;
  //   spyOn(authService, 'initializeFormGroup');
  //   spyOn(authService.form, 'reset');

  //   component.onClear();

  //   expect(authService.form.reset).toHaveBeenCalled();
  //   expect(authService.initializeFormGroup).toHaveBeenCalled();
  // })

  // it('should call onClose and reset the form and close the dialog', ()=>{
  //   const authService = component.authSerivice;
  //   const dialogRef = component.dialogRef;
  //   spyOn(authService, 'initializeFormGroup');
  //   spyOn(authService.form, 'reset');
  //   spyOn(dialogRef, 'close');

  //   component.onClose();

  //   expect(authService.form.reset).toHaveBeenCalled();
  //   expect(authService.initializeFormGroup).toHaveBeenCalled();
  //   expect(dialogRef.close).toHaveBeenCalled();
  // })

  // Additional tests for onSubmit and clearForm can be added here
})
