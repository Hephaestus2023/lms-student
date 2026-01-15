import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';

export const getCourseLearningPath = async (courseId: string) => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.get(`${API_SERVICES}/tracking/performance?course_id=${courseId}`);
    return response.data;
  } catch (error) {
    console.error('Error when get course learning path', error);
    throw error;
  }
};
