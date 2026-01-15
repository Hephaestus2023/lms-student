'use client';

import { useAccountInfo } from '@/contexts/AccountContext';
import { useAuth } from '@/contexts/AuthContext';
import { useCommonTranslation } from '@/hooks/useTranslation';
import { getLoginCookies } from '@/utils/auth/handleCookies';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import PopupConnectGemini from '../popups/PopupConnectGemini';

export default function LandingPage() {
  const router = useRouter();
  const { userGoogleInfo } = useAuth();
  const { user, openConfirmModal, requestConnect, onCancel } = useAccountInfo();
  const { t: tCommon } = useCommonTranslation();

  const userCookie = getLoginCookies();
  const isAuthenticated = userGoogleInfo && userCookie;

  const handleStartClick = () => {
    if (!isAuthenticated) router.push('/login');
    if (user && !user.is_connect_gemini) {
      requestConnect();
    } else router.push('/courses');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white/40">
      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl h-16 font-extrabold mb-4 text-center  bg-[linear-gradient(to_right,#b39cf4,#4aa6ff,#4aa6ff)] 
  bg-clip-text text-transparent"
      >
        {tCommon('welcome')}
      </motion.h1>

      <motion.p
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-lg md:text-xl mb-8 text-center max-w-xl text-gray-600"
      >
        {tCommon('ai_assistant_introduction')}
      </motion.p>

      <motion.button
        onClick={handleStartClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 bg-gradient font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition"
      >
        {tCommon('start_now')}
      </motion.button>
      <PopupConnectGemini open={openConfirmModal} onClose={onCancel} />
    </div>
  );
}
