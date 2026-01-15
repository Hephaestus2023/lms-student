import { IUserCookie } from '@/types/User';
import Cookies from 'universal-cookie';

const cookies = new Cookies();

export const setLoginCookies = (userData: IUserCookie): void => {
  cookies.set('userLogin', userData, { path: '/' });
};

export const getLoginCookies = (): IUserCookie | null => {
  const cookiesResult = cookies.get('userLogin');
  if (!cookiesResult) return null;
  return cookiesResult;
};

export const deleteLoginCookies = (): void => {
  cookies.remove('userLogin', { path: '/' });
};
