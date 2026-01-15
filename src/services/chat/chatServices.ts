import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';
import { IChatMessage } from '@/types/Chat';

export const sendMessage = async (text: string): Promise<IChatMessage> => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.post(`${API_SERVICES}/chatbot-assistant/chat`, { message: text });
    return response.data;
  } catch (error) {
    console.error('sendMessage error:', error);
    throw error;
  }
};
