import { Injectable } from '@angular/core';
import { Contact } from '../models/contact';
import { User } from '../models/user';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private currentUser: User = {
    id: 1,
    name: 'Mike Ross',
    avatar: 'http://emilcarlsson.se/assets/mikeross.png',
    status: 'online',
    socialMedia: {
      facebook: 'mikeross',
      twitter: 'ross81',
      instagram: 'mike.ross'
    }
  };

  private contacts: Contact[] = [
    {
      id: 1,
      name: 'Louis Litt',
      avatar: 'http://emilcarlsson.se/assets/louislitt.png',
      status: 'online',
      lastMessage: 'You just got LITT up, Mike.',
      lastMessageTime: new Date()
    },
    {
      id: 2,
      name: 'Harvey Specter',
      avatar: 'http://emilcarlsson.se/assets/harveyspecter.png',
      status: 'busy',
      lastMessage: 'Wrong. You take the gun, or you pull out a bigger one. Or, you call their bluff. Or, you do any one of a hundred and forty six other things.',
      lastMessageTime: new Date(),
      isActive: true
    },
    // Add other contacts from the original code
  ];

  private messages: { [key: number]: Message[] } = {
    2: [
      {
        id: 1,
        text: 'How the hell am I supposed to get a jury to believe you when I am not even sure that I do?!',
        sender: 'me',
        time: new Date(),
        avatar: 'http://emilcarlsson.se/assets/mikeross.png'
      },
      {
        id: 2,
        text: 'When you\'re backed against the wall, break the god damn thing down.',
        sender: 'them',
        time: new Date(),
        avatar: 'http://emilcarlsson.se/assets/harveyspecter.png'
      },
      // Add other messages from the original code
    ]
  };

  getCurrentUser(): User {
    return this.currentUser;
  }

  getContacts(): Contact[] {
    return this.contacts;
  }

  getMessages(contactId: number): Message[] {
    return this.messages[contactId] || [];
  }

  sendMessage(contactId: number, text: string): void {
    if (!this.messages[contactId]) {
      this.messages[contactId] = [];
    }

    this.messages[contactId].push({
      id: this.messages[contactId].length + 1,
      text,
      sender: 'me',
      time: new Date(),
      avatar: this.currentUser.avatar
    });

    // Update last message in contacts
    const contact = this.contacts.find(c => c.id === contactId);
    if (contact) {
      contact.lastMessage = text;
      contact.lastMessageTime = new Date();
    }
  }

  setUserStatus(status: 'online' | 'away' | 'busy' | 'offline'): void {
    this.currentUser.status = status;
  }
}
