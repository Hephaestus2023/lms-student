'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { IUser } from '@/types/User';

const getUserFromLocalStorage = (): IUser | null => {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('userData');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

const setUserToLocalStorage = (user: IUser) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('userData', JSON.stringify(user));
};

const clearUserFromLocalStorage = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('userData');
};

interface AccountContextType {
  user: IUser | null;
  setUser: (user: IUser) => void;

  openConfirmModal: boolean;
  clearUser: () => void;
  requestConnect: () => void;
  onCancel: () => void;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<IUser | null>(getUserFromLocalStorage);

  const [openConfirmModal, setOpenConfirmModal] = useState(false);

  const requestConnect = () => setOpenConfirmModal(true);
  const onCancel = () => setOpenConfirmModal(false);

  const setUser = (user: IUser) => {
    setUserState(user);
    setUserToLocalStorage(user);
  };

  const clearUser = () => {
    setUserState(null);
    clearUserFromLocalStorage();
  };

  return (
    <AccountContext.Provider
      value={{
        user,
        setUser,
        openConfirmModal,
        clearUser,
        requestConnect,
        onCancel,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};

export const useAccountInfo = () => {
  const context = useContext(AccountContext);
  if (context === undefined) {
    throw new Error('useAccountInfo must be used within an AccountProvider');
  }
  return context;
};
