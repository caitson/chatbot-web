import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit } from '@angular/core';
import { ChatbotService } from '../../core/services/chatbot.service';
import { Instance } from '../../core/models/model';
import { MaterialModule } from '../../core/material/material.module';
import { SearchComponent } from "../../core/components/search/search.component";
import { map } from 'rxjs';
import { DlgNewConnexionComponent } from '../../core/shared/components/dlg-new-connexion/dlg-new-connexion.component';
import { DlgNewSessionComponent } from '../../core/shared/components/dlg-new-session/dlg-new-session.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MaterialModule, SearchComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  public chatbotService = inject(ChatbotService)
  readonly dialog = inject(MatDialog);

  // instances: Instance[] = [];
  instances: any[] = []
  filteredInstances: Instance[] = [];
  searchTerm: string = '';
  statusFilter: string = 'all';
  isLoading: boolean = false;
  ngOnInit(): void {
    this.loadAllInstance();
  }

  // get vinculatedCount(): number {
  //   return this.instances.filter(i => i.phone_connected).length;
  // }

  // get notVinculatedCount(): number {
  //   return this.instances.filter(i => !i.phone_connected).length;
  // }

  loadAllInstance() {
    this.isLoading = true;
    setTimeout(() => {
        this.chatbotService.sessionList().pipe(
      map((response: any) => response.data)
    ).subscribe({
      next: (data) => {
        console.log('Data :: ', data);
        this.instances = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.log('Error :: ', error);
        this.isLoading = false;
      }
    });
    }, 2000);

  }

  // loadMockData(): void {
  //   // Dados de exemplo
  //   this.instances = [
  //     { id: 1, name: 'Instância Principal', type: 'MySQL', vinculated: true, vinculatedDate: new Date('2024-01-15'), createdAt: new Date('2024-01-10') },
  //     { id: 2, name: 'Backup Server', type: 'PostgreSQL', vinculated: false, createdAt: new Date('2024-01-12') },
  //     { id: 3, name: 'Desenvolvimento', type: 'MongoDB', vinculated: true, vinculatedDate: new Date('2024-01-20'), createdAt: new Date('2024-01-18') },
  //     { id: 4, name: 'Produção API', type: 'MySQL', vinculated: true, vinculatedDate: new Date('2024-01-05'), createdAt: new Date('2024-01-03') },
  //     { id: 5, name: 'Cache Server', type: 'Redis', vinculated: false, createdAt: new Date('2024-01-28') },
  //   ];

  //   this.filteredInstances = [...this.instances];
  // }

  filterInstances(): void {
    //   this.filteredInstances = this.instances.filter(instance => {
    //     // Filtro por busca
    //     const matchesSearch = this.searchTerm === '' ||
    //       instance.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
    //       instance.type.toLowerCase().includes(this.searchTerm.toLowerCase());

    //     // Filtro por status
    //     let matchesStatus = true;
    //     if (this.statusFilter === 'vinculated') {
    //       matchesStatus = instance.vinculated;
    //     } else if (this.statusFilter === 'not-vinculated') {
    //       matchesStatus = !instance.vinculated;
    //     }

    //     return matchesSearch && matchesStatus;
    //   });
  }

  refreshList(): void {
    console.log('Atualizando lista...');
    this.loadAllInstance();
  }

  viewDetails(instance: Instance): void {
    console.log('Visualizando detalhes:', instance);
    // Implemente a lógica de visualização de detalhes
  }

  newConnexion() {
    // this.eventBusServie.getGlobalSessionData().subscribe(data => {
    //   const qrCodeUrl = URL.createObjectURL(data);
    const dialogRef = this.dialog.open(DlgNewConnexionComponent, {
      width: '330px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(response => {
      if (response.sucess) {
        this.loadAllInstance()
      }
    });
    // });
    //  this.sessionService.getQRCode().subscribe({
    //     next: (blob) => {
    //       // Converte blob para URL
    //       const qrCodeUrl = URL.createObjectURL(blob);

    //       // Abre o dialog passando a URL da imagem
    //       this.dialog.open(DlgNewSessionComponent, {
    //         data: { qrCodeUrl: qrCodeUrl }
    //       });
    //     },
    //     error: (error) => {
    //       console.error('Erro ao obter QR Code:', error);
    //     }
    //   });

  }

  newSession() {
    const dialogRef = this.dialog.open(DlgNewSessionComponent, {
      width: '400px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
      if (result.sucess) {
        this.loadAllInstance()
      }

    });
    // });
    //  this.sessionService.getQRCode().subscribe({
    //     next: (blob) => {
    //       // Converte blob para URL
    //       const qrCodeUrl = URL.createObjectURL(blob);

    //       // Abre o dialog passando a URL da imagem
    //       this.dialog.open(DlgNewSessionComponent, {
    //         data: { qrCodeUrl: qrCodeUrl }
    //       });
    //     },
    //     error: (error) => {
    //       console.error('Erro ao obter QR Code:', error);
    //     }
    //   });

  }

  toggleVinculation(instance: Instance): void {
    // instance.vinculated = !instance.vinculated;

    // if (instance.vinculated) {
    //   instance.vinculatedDate = new Date();
    // } else {
    //   delete instance.vinculatedDate;
    // }

    // this.filterInstances();
    // console.log(`Instância ${instance.name} ${instance.vinculated ? 'vinculada' : 'desvinculada'}`);
  }

  editInstance(instance: Instance): void {
    console.log('Editando instância:', instance);
    // Implemente a lógica de edição
  }

  deleteInstance(instance: Instance): void {
    // if (confirm(`Tem certeza que deseja excluir a instância "${instance.name}"?`)) {
    //   const index = this.instances.findIndex(i => i.id === instance.id);
    //   if (index !== -1) {
    //     this.instances.splice(index, 1);
    //     this.filterInstances();
    //     console.log('Instância excluída:', instance);
    //   }
    // }
  }



}
