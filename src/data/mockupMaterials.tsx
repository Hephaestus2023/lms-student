import { IMaterial } from '@/types/Course';

const now = new Date();
const yesterday = new Date(now);
yesterday.setDate(now.getDate() - 1);

export const mockupMaterials: IMaterial[] = [
  {
    materialId: 'mat_1',
    courseId: '1',
    topicId: 'topic_1',
    title: 'test.pdf',
    description: 'Document for test course',
    shareUrl: '#',
    createdAt: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 35, 0).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    materialId: 'mat_2',
    courseId: '1',
    title: 'thực hành',
    description: 'Bài thực hành số 1',
    shareUrl: '#',
    createdAt: yesterday.toISOString(),
    updatedAt: yesterday.toISOString(),
  },
  {
    materialId: 'mat_3',
    courseId: '1',
    title: 'Tài liệu tham khảo',
    description: 'Trang kiến thức bổ sung',
    shareUrl: 'htps://example.com',
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  },
];
