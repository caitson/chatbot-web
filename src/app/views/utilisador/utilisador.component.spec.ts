// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { ComponentFixture, TestBed } from "@angular/core/testing"
// import { UtilisadorComponent } from "./utilisador.component"
// import { ToastrModule, ToastrService } from 'ngx-toastr';


// class MockToastrService {

//   toasrConfig = {
//     closeButton: true,
//     timeOut: 3000,
//     positionClass: 'toast-top-right',
//     preventDuplicates: true,
//   };

//   success = jest.fn((message?: string, title?: string, override?: any) => {});
//   error = jest.fn((message?: string, title?: string, override?: any) => {});
//   info = jest.fn((message?: string, title?: string, override?: any) => {});
//   warning = jest.fn((message?: string, title?: string, override?: any) => {});
//   clear = jest.fn((toastId?: number) => {});
//   show = jest.fn((message?: string, title?: string, override?: any, type?: string) => {});
//   remove = jest.fn((toastId: number) => {});
// }

// describe("UtilisateurComponent",()=>{
//   let fixture : ComponentFixture<UtilisadorComponent>
//   let component: UtilisadorComponent;
//   let toastService: MockToastrService;

//   beforeEach(()=>{
//     fixture = TestBed.configureTestingModule({
//       imports: [
//         UtilisadorComponent,
//         HttpClientTestingModule,
//       ],
//       providers: [{provide: ToastrService, useValue: toastService}]
//     }).createComponent(UtilisadorComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   })

//   it('shold be created', ()=>{
//     expect(component).toBeTruthy();
//   })
// })
