import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';

export const getVerifyUrl = async (): Promise<string> => {
  const axiosClient = getAxiosClient();
  const response = await axiosClient.get<string>(`${API_SERVICES}/auth/google/login`);
  return response.data;
};
