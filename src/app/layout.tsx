import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import '@/styles/index.css';
import '@/config/i18n/i18n';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { QueryClientProviderWrapper } from '@/components/providers/QueryClientProviderWrapper';
import { AuthContextProvider } from '@/contexts/AuthContext';
import { AccountProvider } from '@/contexts/AccountContext';
import { TooltipProvider } from '@/components/ui/tooltip';
import { GoogleAnalytics } from '@next/third-parties/google';
import { ThemeProvider } from '@/contexts/ThemeContext';
import MainLayout from '@/components/layout/MainLayout';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Learn AI',
  description: 'AI-powered learning management system',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <GoogleAnalytics gaId="G-4ZG10C9LGX" />
      </head>
      <body className={inter.className}>
        <QueryClientProviderWrapper>
          <AuthContextProvider>
            <AccountProvider>
              <TooltipProvider>
                <ThemeProvider>
                  <MainLayout>{children}</MainLayout>
                </ThemeProvider>
              </TooltipProvider>
            </AccountProvider>
          </AuthContextProvider>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </QueryClientProviderWrapper>
      </body>
    </html>
  );
}
