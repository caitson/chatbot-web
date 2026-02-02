import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Contact } from '../../../../core/models/contact';
import { MaterialModule } from '../../../../core/material/material.module';

@Component({
  selector: 'app-message-input',
  standalone: true,
  imports: [MaterialModule],
  templateUrl: './message-input.component.html',
  styleUrl: './message-input.component.scss'
})
export class MessageInputComponent {

  @Input() contact!: Contact;
  messageText = '';
  @Output() messageSent = new EventEmitter<string>();

  sendMessage(): void {
    console.log('Sending message:', this.messageText);
    if (this.messageText.trim()) {
      this.messageSent.emit(this.messageText);
      this.messageText = '';
    }
  }

  onKeyPress(event: any): void {
    console.log('Key pressed:', event.key);
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

}
