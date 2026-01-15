import { IFileBase } from './File';

export type ChatRole = 'user' | 'assistant';
export type ChatMessageType = 'text' | 'image' | 'file';

export interface IChatMessage {
  message_id: string;
  role: ChatRole;
  content: string;
  created_at: Date;
  isPending?: boolean;
}

export interface IMessagePayLoad {
  text: string;
  role?: ChatRole;
  // course
}

export interface IPrompt {
  content: string;
  file: IFileBase | null;
}

export interface IConversation {
  conversation_id: string;
  conversation_name: string;
  created_at: Date;
}

export type GenerateMode = 'CHAT_BRAINSTORM' | 'GENERATE_DRAFT' | 'DRAFT_FULL';
