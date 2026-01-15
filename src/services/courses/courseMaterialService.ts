/* eslint-disable @typescript-eslint/no-unused-vars */
import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';
import { mockupMaterials } from '@/data/mockupMaterials';
import { ICourse } from '@/types/Course';
import { IMaterial } from '@/types/Course';

export const getCourseMaterialByCourseId = async (courseId: string): Promise<IMaterial[]> => {
  try {
    console.log('Fetching course materials for courseId:', courseId);
    return mockupMaterials;
  } catch (error) {
    console.error('Error fetching course materials:', error);
    throw error;
  }
};

export const createCourseMaterial = async (
  courseId: string,
  data: Omit<IMaterial, 'materialId' | 'updatedAt'>
): Promise<IMaterial> => {
  try {
    console.log('Creating course material for courseId:', courseId);

    const newItem: IMaterial = {
      ...data,
      materialId: crypto.randomUUID(),
      updatedAt: new Date().toISOString(),
    };

    return newItem;
  } catch (error) {
    console.error('Error creating course material:', error);
    throw error;
  }
};
