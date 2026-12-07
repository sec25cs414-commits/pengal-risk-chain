import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import ToastContainer from '@/components/ToastContainer';

export const metadata: Metadata = {
  title: 'Pengal Risk Chain — Women-Friendly Gram Panchayat Early Warning',
  description:
    'An AI-Based Early Warning and Convergence System for Women-Friendly Gram Panchayats.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Mukta+Malar:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen antialiased">
        <AppProvider>
          <Navbar />
          <main className="max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-7">{children}</main>
          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
