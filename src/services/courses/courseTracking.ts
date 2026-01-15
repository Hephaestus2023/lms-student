import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';

export const sendTracking = async (courseId: string, lessonId?: string, duration_ms?: number) => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.post(`${API_SERVICES}/tracking`, {
      course_id: courseId,
      lesson_id: lessonId,
      duration_ms,
    });
    return response.data;
  } catch (error) {
    console.error('Error while sending tracking lesson', error);
  }
};
