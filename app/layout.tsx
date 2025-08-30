import './globals.css';
import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Providers } from './providers';
import { Header } from '@/components/Header';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'ClarifyMe - AI Learning Companion',
  description: 'Simplify complex topics, generate quizzes, and track your learning journey with AI-powered assistance.',
  keywords: ['learning', 'AI', 'education', 'quiz', 'study'],
  authors: [{ name: 'ClarifyMe Team' }],
  openGraph: {
    title: 'ClarifyMe - AI Learning Companion',
    description: 'Simplify complex topics and accelerate your learning with AI assistance.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-inter">
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <footer className="border-t border-slate-200 py-8 px-4">
              <div className="max-w-7xl mx-auto text-center text-sm text-slate-600">
                <p>&copy; 2025 ClarifyMe. All rights reserved. | Powered by AI for better learning.</p>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}