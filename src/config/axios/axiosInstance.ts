import axios, { AxiosInstance } from 'axios';
import { getFreshToken } from '@/utils/auth/handleUser';

const getAxiosClient = (): AxiosInstance => {
  const axiosInstance = axios.create({
    headers: {
      'ngrok-skip-browser-warning': 'true',
    },
  });

  axiosInstance.interceptors.request.use(async (config) => {
    const token = await getFreshToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
  axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response && error.response.status === 401) {
        try {
          const newToken = await getFreshToken();
          if (newToken) {
            error.config.headers.Authorization = `Bearer ${newToken}`;
            return axiosInstance(error.config);
          }
        } catch (e) {
          console.log('Error while refreshing token');
        }
      }
      return Promise.reject(error);
    }
  );

  return axiosInstance;
};

export default getAxiosClient;
