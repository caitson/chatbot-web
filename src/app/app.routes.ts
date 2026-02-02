import { Routes } from '@angular/router';
import { LayoutComponent } from './views/layout/layout.component';
import { UtilisadorComponent } from './views/utilisador/utilisador.component';
import { SupportComponent } from './views/support/support.component';
import { ProfilComponent } from './views/profil/profil.component';
import { HomeComponent } from './views/home/home.component';
import { HistoricoComponent } from './views/historico/historico.component';
import { ChatsComponent } from './views/chats/chats.component';
import { AjudaComponent } from './views/ajuda/ajuda.component';
import { HistMensagemComponent } from './views/hist-mensagem/hist-mensagem.component';
import { HistSessaoComponent } from './views/hist-sessao/hist-sessao.component';
import { ContactoComponent } from './views/contacto/contacto.component';
import { ClienteComponent } from './views/cliente/cliente.component';
import { RoleComponent } from './views/role/role.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
      children: [
          { path: '',
            redirectTo: 'dashboard',
            pathMatch: 'full'
          },
          {
            path: 'dashboard',
            component: HomeComponent,
            data: { animation: 'Inicial' },
          },
          // {
          //   path: 'chats',
          //   component: ChatsComponent
          // },
          {
            path: 'cliente',
            component: ClienteComponent
          },
          {
            path: 'support',
            component: SupportComponent
          },
          {
            path: 'ajuda',
            component: AjudaComponent
          },
          {
            path: 'historico',
            component: HistoricoComponent
          },
          {
            path: 'his/mensagem',
            component: HistMensagemComponent
          },
          {
            path: 'his/sessao',
            component: HistSessaoComponent
          },
          {
            path: 'his/contacto',
            component: ContactoComponent
          },
          {
            path: 'admin/utilisador',
            component: UtilisadorComponent
          },  {
            path: 'admin/role',
            component: RoleComponent
          },
    ],
  },
];


/*    {
      "icon": "account_circle",
      "label": "Admin",
      "routing": "/admin",
      "enabled": true,
      "subImtem": [
        {
          "label": "Utilisador",
          "link": "admin/utilisador",
          "faIcon": "person_add"
        },
        {
          "label": "Role",
          "link": "admin/role",
          "faIcon": "role"
        }
      ]
    }**/
