'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, BookOpen, Target, TrendingUp, Sparkles, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HomePage() {
  const { data: session, status } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (session) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-4 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600 bg-clip-text text-transparent">
            Welcome back, {session.user?.name?.split(' ')[0]}! 🚀
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Ready to clarify complex topics and accelerate your learning journey?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-blue-50 to-white">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center mb-4">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-poppins">Clarify Topics</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-600 mb-6">Break down complex concepts into digestible insights</p>
                <Link href="/clarify">
                  <Button className="gradient-primary text-white hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
                    Start Clarifying <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-yellow-50 to-white">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-poppins">Learning Journal</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-600 mb-6">Track your progress and revisit clarified topics</p>
                <Link href="/journal">
                  <Button variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-50 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
                    View Journal <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-green-50 to-white">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-poppins">Resources</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-600 mb-6">Discover curated books and courses for deeper learning</p>
                <Link href="/resources">
                  <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-50 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
                    Explore <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Upgrade CTA for STUDENT users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 rounded-2xl p-8 text-white text-center"
        >
          <Sparkles className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
          <h2 className="text-3xl font-bold font-poppins mb-4">Unlock Your Full Learning Potential</h2>
          <p className="text-blue-100 mb-6 text-lg max-w-2xl mx-auto">
            Upgrade to PRO for unlimited clarifications, advanced progress tracking, and premium resource recommendations.
          </p>
          <Link href="/billing">
            <Button className="gradient-accent text-black font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 text-lg px-8 py-3">
              Upgrade to PRO <TrendingUp className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-poppins mb-6 leading-tight">
              Clarify<span className="text-yellow-400">Me</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed text-blue-100">
              Transform complex topics into clear, digestible knowledge with AI-powered learning assistance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signin">
                <Button className="gradient-accent text-black font-semibold text-lg px-8 py-4 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200">
                  Start Learning Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 text-lg px-8 py-4 transition-all duration-200">
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Floating elements for visual appeal */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-blue-400 rounded-full opacity-30 animate-bounce"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6 text-slate-800">
              Learning Made Simple
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Our AI-powered platform breaks down complexity into clarity, helping you master any subject faster.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Clarification",
                description: "Get instant, personalized explanations for any complex topic with context-aware AI assistance.",
                color: "blue"
              },
              {
                icon: Target,
                title: "Smart Quizzes",
                description: "Test your understanding with AI-generated quizzes tailored to your learning level.",
                color: "yellow"
              },
              {
                icon: TrendingUp,
                title: "Progress Tracking",
                description: "Monitor your learning journey with detailed analytics and milestone celebrations.",
                color: "green"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white">
                  <CardHeader className="pb-4">
                    <div className={`mx-auto w-16 h-16 ${
                      feature.color === 'blue' ? 'bg-blue-900' :
                      feature.color === 'yellow' ? 'bg-yellow-500' : 'bg-green-600'
                    } rounded-2xl flex items-center justify-center mb-4`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-poppins">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-gradient-surface">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6 text-slate-800">
              Choose Your Learning Path
            </h2>
            <p className="text-xl text-slate-600">Start free and upgrade when you're ready to accelerate your growth.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Student Plan */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full relative bg-white border-2 border-slate-200 hover:shadow-xl transition-all duration-300">
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-poppins mb-2">Student</CardTitle>
                  <div className="text-4xl font-bold text-slate-800">Free</div>
                  <p className="text-slate-600">Perfect for getting started</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    "5 clarifications per month",
                    "Basic quiz generation",
                    "Learning progress tracking",
                    "Community support"
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600" />
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                  <div className="pt-6">
                    <Link href="/auth/signin">
                      <Button className="w-full border-blue-900 text-blue-900 hover:bg-blue-50" variant="outline">
                        Get Started Free
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full relative gradient-primary text-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <div className="absolute top-4 right-4">
                  <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                    POPULAR
                  </span>
                </div>
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-poppins mb-2">Pro</CardTitle>
                  <div className="text-4xl font-bold">$9<span className="text-xl">/month</span></div>
                  <p className="text-blue-100">Accelerate your learning</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    "Unlimited clarifications",
                    "Advanced quiz features",
                    "Export learning journal",
                    "Premium resource recommendations",
                    "Priority support",
                    "Advanced analytics"
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-yellow-400" />
                      <span className="text-blue-100">{feature}</span>
                    </div>
                  ))}
                  <div className="pt-6">
                    <Link href="/auth/signin">
                      <Button className="w-full gradient-accent text-black font-semibold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200">
                        Start Pro Trial
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6 text-slate-800">
              Ready to Transform Your Learning?
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Join thousands of learners who are already using ClarifyMe to master complex topics faster than ever before.
            </p>
            <Link href="/auth/signin">
              <Button className="gradient-primary text-white text-lg px-10 py-4 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200">
                Start Your Journey <Sparkles className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}