export interface User {
  id: number;
  name: string;
  avatar: string;
  status: 'online' | 'away' | 'busy' | 'offline';
  socialMedia: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}
