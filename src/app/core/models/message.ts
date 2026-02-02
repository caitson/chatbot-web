export interface Message {
  id: number;
  text: string;
  sender: 'me' | 'them';
  time: Date;
  avatar: string;
}
