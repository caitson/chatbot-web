import { Component, Inject } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { CommonService } from '../../../../core/services/common.service';
import { StorageService } from '../../../../core/services/storage.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserModel } from '../../../../core/models/model';
import { MaterialModule } from '../../../../core/material/material.module';

@Component({
  selector: 'app-form-utilisador',
  standalone: true,
  imports: [MaterialModule],

  templateUrl: './form-utilisador.component.html',
  styleUrl: './form-utilisador.component.scss'
})
export class FormUtilisadorComponent {

  userData?: UserModel;
  showPassowrd: boolean = false;

  constructor(public authSerivice: AuthService,
    private common: CommonService,
    private store: StorageService,
    private dialogRef: MatDialogRef<FormUtilisadorComponent>,
    @Inject(MAT_DIALOG_DATA) public data: UserModel) { }

  ngOnInit(): void {
  }

  onClear() {
    this.authSerivice.form.reset();
    this.authSerivice.initializeFormGroup();
  }

  onClose() {
    this.authSerivice.form.reset();
    this.authSerivice.initializeFormGroup();
    this.dialogRef.close();
  }

  async onSubmit() {
    if ( this.authSerivice.form.dirty && this.authSerivice.form.valid) {
      if (this.authSerivice.form.get('id')!.value === null || this.authSerivice.form.get('id')!.value === undefined || this.authSerivice.form.get('id')!.value === ''){
        await this.authSerivice.ajouterUtilisateur(this.authSerivice.form.value).toPromise();
        this.common.showSuccess('Submitted successfully');
      } else {
        await this.authSerivice.modifierUtilisateur(this.authSerivice.form.get('id')!.value, this.authSerivice.form.value).toPromise();
        this.authSerivice.form.reset();
        this.common.showSuccess('Update successfully');
      }
    } else {
      this.common.showWarning('Les données n\'ont pas été modifiées');
    }

    this.authSerivice.initializeFormGroup();
    this.onClose();
  }

  clearForm(){
    this.authSerivice.form.reset();
  }
}
