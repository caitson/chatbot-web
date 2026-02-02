import { Component, inject } from '@angular/core';
import { Contact } from '../../core/models/contact';
import { MaterialModule } from '../../core/material/material.module';
import { ChatService } from '../../core/services/chat.service';
import { CommonModule } from '@angular/common';
import { ContactListComponent } from "./components/contact-list/contact-list.component";
import { MessageListComponent } from "./components/message-list/message-list.component";
import { MessageInputComponent } from "./components/message-input/message-input.component";
import { UserProfileComponent } from "./components/user-profile/user-profile.component";

@Component({
  selector: 'app-chats',
  standalone: true,
  imports: [MaterialModule, CommonModule, ContactListComponent, MessageListComponent, MessageInputComponent, UserProfileComponent],
  templateUrl: './chats.component.html',
  styleUrl: './chats.component.scss'
})
export class ChatsComponent {

  selectedContact: Contact | null = null;
  isMobileView = false;

  private chatService = inject(ChatService)

  ngOnInit(): void {
    this.checkViewport();
    window.addEventListener('resize', () => this.checkViewport());

    // Select first contact by default
    const contacts = this.chatService.getContacts();
    this.selectedContact = contacts.find(c => c.isActive) || contacts[0];
  }

  private checkViewport(): void {
    this.isMobileView = window.innerWidth < 735;
  }

  selectContact(contact: Contact): void {
    this.selectedContact = contact;
  }

  onBackToContacts(): void {
    this.selectedContact = null;
  }

}
