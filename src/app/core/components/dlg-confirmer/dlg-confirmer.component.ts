import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from '../../material/material.module';

@Component({
  selector: 'app-dlg-confirmer',
  templateUrl: './dlg-confirmer.component.html',
  standalone: true,
  imports: [MaterialModule],
  styleUrls: ['./dlg-confirmer.component.css']
})
export class DlgConfirmerComponent implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<DlgConfirmerComponent>) { }

  ngOnInit(): void {
  }

  closeDialog(){
    this.dialogRef.close(false);
  }

}
