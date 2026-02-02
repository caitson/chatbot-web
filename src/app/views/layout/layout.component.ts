import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, inject, Renderer2, ViewChild } from '@angular/core';
import { MaterialModule } from '../../core/material/material.module';
import { MenuItemModel, UserModel } from '../../core/models/model';
import { MatSidenav } from '@angular/material/sidenav';
import { BreakpointObserver } from '@angular/cdk/layout';
import { GlobalService } from '../../core/services/global.service';
import { StorageService } from '../../core/services/storage.service';
import { Router, RouterModule } from '@angular/router';
import { UtilsService } from '../../core/services/utils.service';
import { GlobalString } from '../../core/services/global-string';
import { CommonModule } from '@angular/common';
import { Anims } from '../../core/animations/global-animations';
import { EventBusService } from '../../core/services/event-bus.service';
import { SessionService } from '../../core/services/session.service';
import { Environment } from '../../../env';
import { MatDialog } from '@angular/material/dialog';
import { DlgNewSessionComponent } from '../../core/shared/components/dlg-new-session/dlg-new-session.component';
import { DlgNewConnexionComponent } from '../../core/shared/components/dlg-new-connexion/dlg-new-connexion.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, MaterialModule, RouterModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  animations: Anims
})
export class LayoutComponent {

  @ViewChild('sidenav', { static: true }) sidenav!: MatSidenav;

  time: number = 0;

  userInfo!: UserModel;
  pageSelected?: any = 'Painel inicial';

  showSubmenu: boolean = false;
  expanded: boolean = false;
  collapsed = true;

  sideNavWith = '275px'

  menuItems?: MenuItemModel[];
  readonly dialog = inject(MatDialog);

  constructor(
    private readonly elementRef: ElementRef,
    private readonly renderer: Renderer2,
    private observer: BreakpointObserver,
    public globalService: GlobalService,
    public utilsService: UtilsService,
    private store: StorageService,
    private changeDetector: ChangeDetectorRef,
    public router: Router,
    public eventBusServie: EventBusService,
    private sessionService: SessionService

  ) { }

  async ngOnInit() {

    //this.sessionService.initiateSession(Environment.KEY, Environment.TOKEN);

    this.eventBusServie.pageName.subscribe(name => {
      // console.log('Name :: ', name)
    })
    this.loadMenu();
    this.loadUserLogin();
    await this.loadObserve();
  }

  toggleMenu() {
    this.collapsed = !this.collapsed;
  }

  async loadMenu() {
    //  this.menuItems = await this.utilsService.loadMenuItem().toPromise();
    this.menuItems = this.utilsService.menuAdmin;
  }

  async loadObserve() {
    this.observer.observe(['(max-width: 800px)']).subscribe((screnSize) => {
      if (screnSize.matches) {
        this.sidenav.mode = 'over';
        this.sidenav.close();
      } else {
        this.sidenav.mode = 'side';
        this.sidenav.open();
      }
    });
  }

  onItemSelected(item: MenuItemModel) {
    if (!item.subItem || !item.subItem.length) {
      this.expanded = false;
      this.router.navigate([item.routing]);
    }

    if (item.subItem && item.subItem.length) {
      this.expanded = !this.expanded;
    }
  }

  getPg(outlet: any) {
    this.pageSelected = outlet.activatedRouteData['animation'] || this.pageSelected;
  }

  ngAfterViewInit() {
    this.changeDetector.detectChanges();
  }

  logout() {
    this.globalService
      .openDialogLogout("Etes-vous sûr de vouloir quitter l'application ?")
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          this.store.clearData(GlobalString.KEY_USER);
          this.router.navigateByUrl('/dashboard/apps');
          return;
        }
      });
  }

  loadUserLogin() {
    this.userInfo = this.store.getDataCrypto(GlobalString.KEY_USER);
  }

  animateSidenav() {
    const $matSidenav = this.elementRef.nativeElement.querySelector(
      'mat-sidenav'
    );
    const $matSidenavContent = this.elementRef.nativeElement.querySelector(
      'mat-sidenav-content'
    );

    if (this.sidenav?.opened) {
      this.sidenav?.toggle();
      window.setTimeout(() => {
        this.renderer.setStyle($matSidenav, 'width', '0px');
        this.renderer.setStyle(
          $matSidenav,
          'transform',
          'translate3d(0, 0, 0)'
        );
        window.setTimeout(() => {
          this.renderer.setStyle($matSidenav, 'width', '65px');
          this.renderer.setStyle($matSidenav, 'transition', 'width 0.3s');
          this.renderer.setStyle($matSidenav, 'visibility', 'visible');
          this.renderer.setStyle($matSidenavContent, 'margin-left', '65px');
        }, 100);
      }, 400);
    } else {
      this.renderer.removeStyle($matSidenav, 'width');
      this.renderer.removeStyle($matSidenav, 'transition');
      this.renderer.removeStyle($matSidenav, 'visibility');
      this.renderer.removeStyle($matSidenav, 'transform');
      this.renderer.removeStyle($matSidenavContent, 'margin-left');
      this.sidenav?.toggle();
    }
  }

  newSession() {
    // this.eventBusServie.getGlobalSessionData().subscribe(data => {
    //   const qrCodeUrl = URL.createObjectURL(data);
      const dialogRef = this.dialog.open(DlgNewSessionComponent, {
        width: '400px',
        data: {}
      });

      dialogRef.afterClosed().subscribe(result => {
        console.log(`Dialog result: ${result}`);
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

    newConnexion() {
    // this.eventBusServie.getGlobalSessionData().subscribe(data => {
    //   const qrCodeUrl = URL.createObjectURL(data);
      const dialogRef = this.dialog.open(DlgNewConnexionComponent, {
        width: '350px',
        data: {}
      });

      dialogRef.afterClosed().subscribe(result => {
        console.log(`Dialog result: ${result}`);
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

}
