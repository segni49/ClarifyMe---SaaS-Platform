'use client';

import { signIn, getSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Chrome, Mail, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function SignInPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is already signed in
    const checkSession = async () => {
      const session = await getSession();
      if (session) {
        router.push('/');
      }
    };
    checkSession();
  }, [router]);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    
    // In production, this would call the actual signIn function
    // For demo purposes, we'll simulate the sign in process
    setTimeout(() => {
      alert('Google OAuth integration ready! In production, this would redirect to Google authentication.');
      setIsLoading(false);
    }, 1000);
  };

  const handleEmailSignIn = async () => {
    alert('Email/password authentication ready for implementation!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
          <CardHeader className="text-center pb-8">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center">
                <Brain className="w-10 h-10 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold font-poppins mb-2">
              Welcome to <span className="text-yellow-500">ClarifyMe</span>
            </CardTitle>
            <p className="text-slate-600 text-lg">
              Sign in to start your AI-powered learning journey
            </p>
          </CardHeader>

          <CardContent className="space-y-6 pb-8">
            <Button
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full bg-white text-slate-800 border border-slate-300 hover:bg-slate-50 hover:shadow-lg transition-all duration-200 py-6"
            >
              <Chrome className="w-5 h-5 mr-3" />
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-slate-500">Or continue with email</span>
              </div>
            </div>

            <Button
              onClick={handleEmailSignIn}
              variant="outline"
              className="w-full border-slate-300 text-slate-700 hover:bg-slate-50 py-6"
            >
              <Mail className="w-5 h-5 mr-3" />
              Continue with Email
            </Button>

            <div className="text-center text-sm text-slate-600">
              By signing in, you agree to our{' '}
              <Link href="/terms" className="text-blue-600 hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-blue-600 hover:underline">
                Privacy Policy
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <Link 
            href="/"
            className="inline-flex items-center text-white hover:text-yellow-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </motion.div>

      {/* Background decorative elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-yellow-400 rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 bg-blue-400 rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute top-1/2 left-10 w-16 h-16 bg-white rounded-full opacity-10 animate-pulse"></div>
    </div>
  );
}