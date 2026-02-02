import { Component, inject } from '@angular/core';
import { ChatService } from '../../../../core/services/chat.service';
import { User } from '../../../../core/models/user';
import { MaterialModule } from '../../../../core/material/material.module';
import { StatusOptionsComponent } from "../status-options/status-options.component";

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [MaterialModule, StatusOptionsComponent],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss'
})
export class UserProfileComponent {

  private chatService = inject(ChatService)

  user!: User;
  isExpanded = false;
  showStatusOptions = false;

  ngOnInit(): void {
    this.user = this.chatService.getCurrentUser();
  }

  toggleExpand(): void {
    this.isExpanded = !this.isExpanded;
  }

  toggleStatusOptions(): void {
    this.showStatusOptions = !this.showStatusOptions;
  }

  setStatus(status: 'online' | 'away' | 'busy' | 'offline'): void {
    this.user.status = status;
    this.chatService.setUserStatus(status);
    this.showStatusOptions = false;
  }

}
