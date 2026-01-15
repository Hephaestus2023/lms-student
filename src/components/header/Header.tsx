'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import HeaderMenuDropdown from './components/HeaderMenuDropdown';
import HeaderLanguageDropdown from './components/HeaderLanguageDropdown';
// import ConnectGeminiButton from "./components/ConnectGeminiButton";
import { useAccountInfo } from '@/contexts/AccountContext';
import { useQuery } from '@tanstack/react-query';
import { getAccountInfo } from '@/utils/auth/handleUser';
import ButtonLogin from './components/ButtonLogin';
import Image from 'next/image';
import { assets } from '@/assets/assets';
import { useAuth } from '@/contexts/AuthContext';

const Header = () => {
  const { setUser } = useAccountInfo();
  const { userGoogleInfo } = useAuth();
  const isGuest = userGoogleInfo?.isAnonymous;

  // Check for user authentication
  const { refetch: refetchAccountInfo } = useQuery({
    queryKey: ['accountInfo'],
    queryFn: () => getAccountInfo(),
    enabled: !!userGoogleInfo && !isGuest,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: false,
  });

  useEffect(() => {
    (async () => {
      const { data } = await refetchAccountInfo();
      setUser(data);
    })();
  }, [refetchAccountInfo]);

  return (
    <header
      className={`fixed top-0 z-40 h-16 backdrop-blur-md bg-glass shadow-sm border-r border-white/20 transition-all duration-300
        w-screen left-0
      `}
    >
      <div className="h-full flex items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link href="/">
            <Image src={assets.logo} alt="logo" className="h-[4.5rem] w-[5rem]" />
          </Link>
        </div>
        <div className="flex-1"></div>

        <div className="flex items-center space-x-6">
          {/* Connect Gemini Button */}
          {/* {user && !user.is_connect_gemini && <ConnectGeminiButton />} */}
          {/* Language Dropdown */}
          <HeaderLanguageDropdown />

          {userGoogleInfo ? <HeaderMenuDropdown /> : <ButtonLogin />}
        </div>
      </div>
    </header>
  );
};

export default Header;
