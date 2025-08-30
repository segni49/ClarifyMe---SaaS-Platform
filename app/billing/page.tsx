'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Crown, Zap, TrendingUp, BookOpen, Target, Shield, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function BillingPage() {
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    setIsLoading(true);
    
    // Simulate IntaSend payment process
    setTimeout(() => {
      alert('Payment integration ready! In production, this would redirect to IntaSend payment page.');
      setIsLoading(false);
    }, 1000);
  };

  const features = {
    student: [
      "5 clarifications per month",
      "Basic quiz generation", 
      "Learning progress tracking",
      "Community support",
      "Mobile app access"
    ],
    pro: [
      "Unlimited clarifications",
      "Advanced quiz features",
      "Export learning journal",
      "Premium resource recommendations",
      "Priority support",
      "Advanced analytics & insights",
      "API access for integrations",
      "Custom learning paths",
      "Offline mode support"
    ]
  };

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <Crown className="w-16 h-16 mx-auto mb-6 text-blue-900" />
        <h1 className="text-4xl font-bold font-poppins mb-4">Choose Your Plan</h1>
        <p className="text-xl text-slate-600 mb-8">Sign in to upgrade your learning experience.</p>
        <Link href="/auth/signin">
          <Button className="gradient-primary text-white px-8 py-3">Sign In to Continue</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-4 bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
          Choose Your Learning Path
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Unlock your full learning potential with our AI-powered platform. Start free and upgrade when ready.
        </p>
      </motion.div>

      {/* Current Plan Status */}
      {session.user?.role && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {session.user.role === 'PRO' ? (
                    <Crown className="w-6 h-6 text-yellow-500" />
                  ) : (
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  )}
                  <div>
                    <h3 className="text-lg font-semibold">
                      Current Plan: <span className="text-blue-900">{session.user.role}</span>
                    </h3>
                    <p className="text-sm text-slate-600">
                      {session.user.role === 'PRO' 
                        ? 'You have access to all premium features' 
                        : 'Upgrade to unlock unlimited access'
                      }
                    </p>
                  </div>
                </div>
                
                {session.user.role === 'PRO' && (
                  <Badge className="gradient-accent text-black font-semibold">
                    Active Subscription
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Student Plan */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className={`h-full relative bg-white border-2 hover:shadow-xl transition-all duration-300 ${
            session.user?.role === 'STUDENT' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-slate-200'
          }`}>
            {session.user?.role === 'STUDENT' && (
              <div className="absolute top-4 right-4">
                <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                  Current Plan
                </Badge>
              </div>
            )}
            
            <CardHeader className="text-center pb-8">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-slate-600" />
              </div>
              <CardTitle className="text-2xl font-poppins mb-2">Student</CardTitle>
              <div className="text-4xl font-bold text-slate-800 mb-2">Free</div>
              <p className="text-slate-600">Perfect for getting started</p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {features.student.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4">
                {session.user?.role === 'STUDENT' ? (
                  <Button className="w-full" variant="outline" disabled>
                    Current Plan
                  </Button>
                ) : (
                  <Button className="w-full border-blue-900 text-blue-900 hover:bg-blue-50" variant="outline">
                    Current Plan
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Pro Plan */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className={`h-full relative hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${
            session.user?.role === 'PRO' 
              ? 'gradient-primary text-white border-0' 
              : 'gradient-primary text-white border-0'
          }`}>
            <div className="absolute top-4 right-4">
              <Badge className="bg-yellow-400 text-black font-semibold">
                {session.user?.role === 'PRO' ? 'ACTIVE' : 'POPULAR'}
              </Badge>
            </div>
            
            <CardHeader className="text-center pb-8">
              <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-black" />
              </div>
              <CardTitle className="text-2xl font-poppins mb-2">Pro</CardTitle>
              <div className="text-4xl font-bold mb-2">$9<span className="text-xl">/month</span></div>
              <p className="text-blue-100">Accelerate your learning</p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {features.pro.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-yellow-400" />
                    <span className="text-blue-100">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4">
                {session.user?.role === 'PRO' ? (
                  <Button className="w-full gradient-accent text-black font-semibold" disabled>
                    Current Plan
                  </Button>
                ) : (
                  <Button 
                    onClick={handleSubscribe}
                    disabled={isLoading}
                    className="w-full gradient-accent text-black font-semibold hover:shadow-xl"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 mr-2" />
                        Upgrade to Pro
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Payment Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mt-12"
      >
        <Card className="max-w-2xl mx-auto bg-slate-50 border-slate-200">
          <CardContent className="p-6">
            <Shield className="w-8 h-8 mx-auto mb-4 text-green-600" />
            <h3 className="text-lg font-semibold mb-2">Secure Payments</h3>
            <p className="text-slate-600 text-sm">
              All payments are processed securely through IntaSend. Your data is encrypted and protected.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-16"
      >
        <h2 className="text-3xl font-bold font-poppins text-center mb-8 text-slate-800">
          Frequently Asked Questions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            {
              question: "Can I cancel anytime?",
              answer: "Yes! You can cancel your subscription at any time. You'll retain Pro access until the end of your billing period."
            },
            {
              question: "What payment methods do you accept?",
              answer: "We accept all major credit cards, mobile money, and bank transfers through our secure IntaSend integration."
            },
            {
              question: "Is there a free trial?",
              answer: "Your Student account includes free access to core features. Upgrade to Pro for unlimited access and advanced features."
            },
            {
              question: "How does the AI clarification work?",
              answer: "Our AI analyzes your confusion points and generates personalized explanations, key insights, and targeted quizzes to help you understand complex topics."
            }
          ].map((faq, index) => (
            <Card key={index} className="bg-white border border-slate-200 hover:shadow-md transition-all">
              <CardContent className="p-6">
                <h4 className="font-semibold text-slate-800 mb-3">{faq.question}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  );
}