import type { Timestamp } from 'firebase/firestore';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  status: string;
}

export interface Chatroom {
  id: string;
  users: string[];
  usersData: Record<string, UserProfile>;
  timestamp: Timestamp | null;
  lastMessage: string | null;
}

export interface SelectedChatroom {
  id: string;
  myData: UserProfile;
  otherData: UserProfile;
}

export interface Message {
  id: string;
  chatRoomId: string;
  sender: string;
  content: string;
  time: Timestamp | null;
  image?: string | null;
}

export interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}
