import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';

export const submitQuizAnswers = async (lessonId: string, answers: number[], time_taken: number): Promise<number[]> => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.post(`${API_SERVICES}/submission/quiz`, {
      answers,
      lesson_id: lessonId,
      time_taken,
    });
    return response.data;
  } catch (error) {
    console.error('Error submitting quiz', error);
    throw error;
  }
};

export const submitAssignment = async (assignmentId: string, text: string, files: File[], time_taken: number) => {
  const axiosClient = getAxiosClient();
  try {
    const formData = new FormData();
    formData.append('lesson_id', assignmentId);
    formData.append('time_taken', time_taken.toString());
    if (text) {
      formData.append('submission_text', text);
    }

    if (files && files.length > 0) {
      files.forEach((file) => {
        formData.append('files', file);
      });
    }

    const response = await axiosClient.post(`${API_SERVICES}/submission/assignment`, formData);
    return response.data;
  } catch (error) {
    console.error('Error uploading assignment result', error);
    throw error;
  }
};

export const getQuizSubmissions = async (quizId: string) => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.get(`${API_SERVICES}/submission/quiz/result?lesson_id=${quizId}`);

    return response.data;
  } catch (error) {
    console.error('Error getting quiz submissions', error);
    throw error;
  }
};

export const getAssignmentSubmission = async (lessonId: string) => {
  const axiosClient = getAxiosClient();
  try {
    const response = await axiosClient.get(`${API_SERVICES}/submission/assignment/result?lesson_id=${lessonId}`);
    return response.data;
  } catch (error) {
    console.error('Error getting assignment submission', error);
    throw error;
  }
};
