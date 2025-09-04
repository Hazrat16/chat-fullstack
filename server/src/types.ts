export interface ChatMessage {
  username: string;
  message: string;
  timestamp: string;
}

export interface UserEvent {
  username: string;
  message: string;
  timestamp: string;
}

export interface UsernameAssigned {
  username: string;
}

export interface ClientToServerEvents {
  chatMessage: (data: { message: string }) => void;
}

export interface ServerToClientEvents {
  usernameAssigned: (data: UsernameAssigned) => void;
  chatMessage: (data: ChatMessage) => void;
  userJoined: (data: UserEvent) => void;
  userLeft: (data: UserEvent) => void;
}
