import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { UserModel } from '../../core/models/model';
import { FormUtilisadorComponent } from './components/form-utilisador/form-utilisador.component';
import { CommonService } from '../../core/services/common.service';
import { StorageService } from '../../core/services/storage.service';
import { AuthService } from '../../core/services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../core/material/material.module';
import { OuiNonPipe } from '../../core/pipes/oui-non.pipe';
import { SearchComponent } from '../../core/components/search/search.component';

@Component({
  selector: 'app-utilisador',
  standalone: true,
  imports: [CommonModule, MaterialModule, OuiNonPipe, SearchComponent],
  templateUrl: './utilisador.component.html',
  styleUrl: './utilisador.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class UtilisadorComponent {

  displayedColumns: string[] = ['id', 'firstName', 'lastName', 'username', 'email','role','enabled', 'phoneNumber', 'isPermanent', 'actions'];
  dataSource = new MatTableDataSource<UserModel>();
  dataSourceSearch = new MatTableDataSource<UserModel>();

  // faSearch = faSearch;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  listUsers?: UserModel[] = [];
  userData?: UserModel;
  constructor(private fb: FormBuilder,
    private dialog: MatDialog,
    private utilisateurService: AuthService,
    private store: StorageService,
    private common: CommonService) { }

  ngOnInit(): void {
    this.userData = this.store.getDataCrypto('user')
    this.loadUtilisateurs();
  }

addUtilisateur(){
  this.openDialog()
}

editUtilisateur(user: UserModel){
  this.openDialog(user);
}

openDialog(data?: UserModel){
  const dialogData = this.dialog.open(FormUtilisadorComponent, {
    disableClose: true,
    autoFocus: false,
    width: '40%',
    data: { user: data }
 });
 dialogData.afterClosed().subscribe(async () => {
  await this.loadUtilisateurs();
});
}

  async updateStatusUser(user: UserModel){
  user.enabled = !user.enabled;
  await this.utilisateurService.modifierUtilisateur(user.id, user).toPromise();
  this.common.showSuccess('Profil successfully updated');
}

search(event: Event){
    const filterValue = (event.target as HTMLInputElement).value
    this.dataSource.filter = filterValue.trim().toLowerCase();
}

async loadUtilisateurs(){
  this.listUsers = await this.utilisateurService.listAllUtilisateur().toPromise();
  this.dataSource = new MatTableDataSource<UserModel>(this.listUsers);
  this.dataSource.paginator = this.paginator;
  this.dataSource.sort = this.sort;
}
}
