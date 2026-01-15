import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';
import { auth } from '@/config/firebase/firebaseConfig';

export const getAccountInfo = async () => {
  const axiosClient = getAxiosClient();
  const response = await axiosClient.get(`${API_SERVICES}/account/me?role=student`);
  return response.data;
};

export const getFreshToken = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) return null;
  return await user.getIdToken();
};
