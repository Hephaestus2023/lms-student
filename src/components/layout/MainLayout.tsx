'use client';

import type React from 'react';

import { Suspense, useState } from 'react';
import { useAccountInfo } from '@/contexts/AccountContext';
import { WavyBackground } from '../background/WavyBackground';
import Header from '../header/Header';
import Sidebar from '../sidebar/SideBar';
import PageLoading from '@/shared/PageLoading';
import ChatWindow from '@/features/lms-student/chat/components/ChatWindow';
import FloatingButton from '@/features/lms-student/chat/components/FloatingButton';
import PopupConnectGemini from '../popups/PopupConnectGemini';

interface MainLayoutProps {
  children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { user, openConfirmModal, onCancel } = useAccountInfo();

  return (
    <WavyBackground>
      <div className="w-screen text-theme-primary transition-colors duration-200 relative">
        <Header />

        <div className="h-[calc(100vh-3.5rem)] flex mt-14 overflow-hidden absolute inset-0 bottom-0">
          {user && user.is_connect_gemini && <Sidebar />}

          <Suspense fallback={<PageLoading />}>
            <div className="w-full h-full overflow-y-scroll">{children}</div>
          </Suspense>
        </div>
        {user && user.is_connect_gemini && (
          <>
            {isChatOpen && <ChatWindow onClose={() => setIsChatOpen(false)} />}

            <FloatingButton isOpen={isChatOpen} onClick={() => setIsChatOpen(!isChatOpen)} />
          </>
        )}
        {/* Modal xác nhận kết nối Gemini — sống ở layout tổng */}
        <PopupConnectGemini open={openConfirmModal} onClose={onCancel} />
      </div>
    </WavyBackground>
  );
}

export default MainLayout;
