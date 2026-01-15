import CourseDetail from '@/features/lms-student/courses/courses-detail/CourseDetail';

export default function CourseDetailLayout({ children }: { children: React.ReactNode }) {
  return <CourseDetail>{children}</CourseDetail>;
}
