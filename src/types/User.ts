export type User = {
  avatar: string;
  name: string;
  email: string;
  joinedDate: string;
  course: string;
  status: string;
};

export interface IUserCookie {
  token: string;
}

export type UserRole = 'teacher' | 'student';

export interface IUser {
  user_id: string;
  role: UserRole;
  email: string;
  last_login: string;
  status: string;
  is_connect_gemini: boolean;
  created_at: string;
  updated_at: string;
}

export interface ITeacherInfo {
  name: string;
  phone: string;
  contact_address: string;
}
