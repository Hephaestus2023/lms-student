export interface IUserCourseState {
  id: string;
  chapters: IUserChapter[];
}

export interface IUserChapter {
  id: string;
  title: string;
  order: number;
  overview: string;
  lessons: IUserLesson[];
}

export interface IUserLesson {
  id: string;
  title: string;
  type: string;
  status: LessonStatus;
  last_accessed?: string;
}

export interface ICourse {
  id: string;
  lecturer_id: string;
  title: string;
  description: string;
  tools_and_skills: string[];
  full_name?: string;
  count_chapter?: number;
  image?: string;
  for_whom: string[];
  objective: string;
  created_at: string; // ISO
  updated_at: string; // ISO
  chapters: IChapter[];
  is_studied?: EnrollmentStatus;
  
}

export interface IChapter {
  id: string;
  title: string;
  order: number;
  overview: string;
  lessons: ILesson[];
  day_unlock?: number;
  is_unlock?: boolean;
  type?: ChapterType;
}

export type ChapterType = 'NORMAL' | 'TEST';

export type LessonType = 'CONTENT' | 'VIDEO' | 'QUIZ' | 'ASSIGNMENT';

interface IBaseLesson {
  id: string;
  title: string;
  order: number;
  is_viewed: boolean;
  update_at?: string;
}

export type ILesson = IContentLesson | IVideoLesson | IQuizLesson | IAssignmentLesson;

export interface IContentLesson extends IBaseLesson {
  type: 'CONTENT';
  content: IContentText;
}

export interface IVideoLesson extends IBaseLesson {
  type: 'VIDEO';
  content: IContentVideo | null;
}

export interface IQuizLesson extends IBaseLesson {
  type: 'QUIZ';
  content: {
    time_limit: number;
    questions: IQuestion[];
  };
}

export type MoveDirection = 'up' | 'down';

export interface MoveLessonVariables {
  chapterIndex: number;
  lessonIndex: number;
  direction: MoveDirection;
}

export interface MoveLessonContext {
  previousCourseData?: ICourse;
}

export interface IAssignmentLesson extends IBaseLesson {
  type: 'ASSIGNMENT';
  content: IContentAssignment;
}

export type UILesson = ILesson & { id: string; type: string; order?: number; index?: number };

export interface IContentVideo {
  url: string;
}

export interface IContentText {
  content: string;
}

export interface IContentAssignment {
  tasks: string[];
  objectives: string[];
  deliverables: string[];
  deadline_hours?: number;
}

export interface IContentQuiz {
  time_limit: number;
  questions: IQuestion[];
}

export interface ISubmission {
  id: string;
  assignmentId: string;
  student_name: string;
  submittedAt: string;
  submission_text?: string;
  files?: string[];
  point?: number;
  feedback?: string;
  status: SubmissionStatus;
}

export interface IQuestion {
  question: string;
  options: string[];
  answer: number;
}

export interface ICourseInfoAIGenerate {
  title: string;
  description: string;
  knowledge: File | null;
  userPrompt: string;
}

export type AssignmentStatus = 'draft' | 'published' | 'closed';

export type SubmissionStatus = 'DRAFT' | 'SUBMITTED' | 'GRADED' | 'LATE' | 'AI-GRADED';

export interface ITopic {
  topicId: string;
  courseId: string;
  title: string;
}

export interface IMaterial {
  materialId: string;
  courseId: string;
  topicId?: string;
  title: string;
  description?: string;
  files?: string[];
  links?: string[];
  embeds?: string[];
  shareUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type RecordingOptions = {
  expiresInDays: number; // 30..90
  releaseMode: 'schedule' | 'all';
};

export type LiveOptions = {
  title?: string;
  startAt?: string;
};

export type LessonStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';

export type EnrollmentStatus = 'ACTIVE' | 'PENDING' | 'DROPPED' | 'NONE' | 'COMPLETED' | 'REJECTED';

export interface IEnrollment {
  id: string;
  student_id: string;
  lesson_id: string;
  status: EnrollmentStatus;
  enrolledAt: string;
  last_accessed?: string;
  created_at: string;
}
