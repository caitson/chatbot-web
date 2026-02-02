export interface Contact {
  id: number;
  name: string;
  avatar: string;
  status: 'online' | 'away' | 'busy' | 'offline';
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount?: number;
  isActive?: boolean;
}
