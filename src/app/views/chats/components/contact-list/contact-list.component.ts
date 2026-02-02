import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Contact } from '../../../../core/models/contact';
import { MaterialModule } from '../../../../core/material/material.module';
import { ChatService } from '../../../../core/services/chat.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [MaterialModule, CommonModule],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss'
})
export class ContactListComponent {

  private chatService = inject(ChatService)

  @Input() selectedContact: Contact | null = null;
  @Output() contactSelected = new EventEmitter<Contact>();

  contacts = this.chatService.getContacts();
  searchQuery = '';
  isMobileView: boolean = false;


  get filteredContacts(): Contact[] {
    if (!this.searchQuery) return this.contacts;
    return this.contacts.filter(contact =>
      contact.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  selectContact(contact: Contact): void {
    this.contactSelected.emit(contact);
  }

}
