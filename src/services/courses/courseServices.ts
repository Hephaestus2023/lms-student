import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';
import { ICourse } from '@/types/Course';

export const getCourseOverviewById = async (courseId: string): Promise<ICourse> => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.get<ICourse>(`${API_SERVICES}/course/${courseId}/student/overview`);
    return response.data;
  } catch (error) {
    console.error('Error fetching course overview:', error);
    throw error;
  }
};

export const getFullCourseById = async (courseId: string): Promise<ICourse> => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.get<ICourse>(`${API_SERVICES}/course/${courseId}/student`);
    return response.data;
  } catch (error) {
    console.error('Error fetching course overview:', error);
    throw error;
  }
};

export const getListCourse = async (): Promise<ICourse[]> => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.get<ICourse[]>(`${API_SERVICES}/courses/student`);
    return response.data;
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw error;
  }
};

export const getRecentCourses = async (): Promise<ICourse[]> => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.get<ICourse[]>(`${API_SERVICES}/courses/student/recent`);
    return response.data;
  } catch (error) {
    console.error('Error fetching recent courses:', error);
    throw error;
  }
};
