export interface User {
  id: string;
  name: string;
  cursor?: {
    line: number;
    ch: number;
  };
}

export interface RoomState {
  code: string;
  language: string;
  participants: User[];
}

export type Language = 'javascript' | 'python' | 'cpp' | 'java' | 'go' | 'rust';
