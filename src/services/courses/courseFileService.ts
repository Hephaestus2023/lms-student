import getAxiosClient from "@/config/axios/axiosInstance";
import { API_SERVICES } from "@/config/config";


export const previewFile = async (path: string) => {
  const axiosClient = getAxiosClient();
  const response = await axiosClient.get(`${API_SERVICES}/files/preview?path_name=${path}`, {
    responseType: "arraybuffer",
  });
  return response;
}

export const downloadFile = async (path: string) => {
  const axiosClient = getAxiosClient();
  const response = await axiosClient.get(`${API_SERVICES}/files/download?path_name=${path}`, { responseType: 'blob' });


  return response;
}