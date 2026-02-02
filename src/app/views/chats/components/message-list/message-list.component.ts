import { Component, ElementRef, inject, Input, ViewChild } from '@angular/core';
import { Contact } from '../../../../core/models/contact';
import { Message } from '../../../../core/models/message';
import { MaterialModule } from '../../../../core/material/material.module';
import { ChatService } from '../../../../core/services/chat.service';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [MaterialModule],
  templateUrl: './message-list.component.html',
  styleUrl: './message-list.component.scss'
})
export class MessageListComponent {

  private chatService = inject(ChatService)

  @Input() contact!: Contact;
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;

  messages: Message[] = [];

  ngOnInit(): void {
    this.messages = this.chatService.getMessages(this.contact.id);
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }

}
