'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, Lightbulb, HelpCircle, CheckCircle, Bookmark, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { ClarifyCard } from '@/components/ClarifyCard';
import { QuizBlock } from '@/components/QuizBlock';

interface ClarificationResult {
  id: string;
  topic: string;
  confusion: string;
  summary: string;
  keyPoints: string[];
  quiz: {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  }[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number;
  resources: {
    title: string;
    type: 'article' | 'video' | 'book';
    url: string;
  }[];
}

export default function ClarifyPage() {
  const { data: session, status } = useSession();
  const [topic, setTopic] = useState('');
  const [confusion, setConfusion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ClarificationResult | null>(null);
  const [savedEntries, setSavedEntries] = useState<ClarificationResult[]>([]);

  useEffect(() => {
    // Load saved entries
    const saved = localStorage.getItem('clarifyMe_entries');
    if (saved) {
      setSavedEntries(JSON.parse(saved));
    }
  }, []);

  const handleClarify = async () => {
    if (!topic.trim() || !confusion.trim()) return;
    
    setIsLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const mockResult: ClarificationResult = {
        id: Date.now().toString(),
        topic,
        confusion,
        summary: `${topic} can be understood as a fundamental concept that builds upon several key principles. The main idea revolves around understanding how different components interact and influence each other within the broader context. This creates a framework for approaching similar problems and concepts.`,
        keyPoints: [
          `Core principle: ${topic} operates through interconnected systems`,
          'Understanding the relationships between components is crucial',
          'Practical applications can be found in everyday scenarios',
          'Building blocks can be combined for more complex concepts'
        ],
        quiz: [
          {
            question: `What is the most important aspect to understand about ${topic}?`,
            options: [
              'Memorizing all details',
              'Understanding core relationships',
              'Learning technical jargon',
              'Following step-by-step procedures'
            ],
            correct: 1,
            explanation: 'Understanding relationships helps you apply knowledge flexibly to new situations.'
          },
          {
            question: `How can you best apply knowledge about ${topic}?`,
            options: [
              'Only in academic settings',
              'Through practical examples',
              'By avoiding complexity',
              'In isolation from other concepts'
            ],
            correct: 1,
            explanation: 'Practical application helps solidify understanding and reveals real-world relevance.'
          }
        ],
        difficulty: 'intermediate',
        estimatedTime: 15,
        resources: [
          {
            title: `Complete Guide to ${topic}`,
            type: 'book',
            url: '#'
          },
          {
            title: `${topic} Explained Simply`,
            type: 'video',
            url: '#'
          },
          {
            title: `Advanced ${topic} Concepts`,
            type: 'article',
            url: '#'
          }
        ]
      };
      
      setResult(mockResult);
      setIsLoading(false);
      
      // Save to localStorage
      const newEntries = [mockResult, ...savedEntries].slice(0, 10);
      setSavedEntries(newEntries);
      localStorage.setItem('clarifyMe_entries', JSON.stringify(newEntries));
    }, 2000);
  };

  const saveEntry = () => {
    if (!result) return;
    // Entry is already saved in handleClarify
    alert('Entry saved to your learning journal!');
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
        <Brain className="w-16 h-16 mx-auto mb-6 text-blue-900" />
        <h1 className="text-4xl font-bold font-poppins mb-4">Please Sign In</h1>
        <p className="text-xl text-slate-600 mb-8">Access your AI learning companion and start clarifying complex topics.</p>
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
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-4 bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
          Clarify Complex Topics
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Transform confusion into clarity with AI-powered explanations and personalized quizzes.
        </p>
      </motion.div>

      <Tabs defaultValue="clarify" className="space-y-8">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="clarify" className="flex items-center gap-2">
            <Brain className="w-4 h-4" />
            New Topic
          </TabsTrigger>
          <TabsTrigger value="recent" className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Recent
          </TabsTrigger>
        </TabsList>

        <TabsContent value="clarify" className="space-y-6">
          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl font-poppins">
                <Lightbulb className="w-6 h-6 text-yellow-500" />
                What would you like to clarify?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Topic or Subject
                  </label>
                  <Input
                    placeholder="e.g., Quantum Physics, Machine Learning, Financial Markets..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="text-lg"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    What specifically confuses you?
                  </label>
                  <Textarea
                    placeholder="Describe what you find confusing or difficult to understand about this topic..."
                    value={confusion}
                    onChange={(e) => setConfusion(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                </div>
              </div>

              <Button
                onClick={handleClarify}
                disabled={!topic.trim() || !confusion.trim() || isLoading}
                className="w-full gradient-primary text-white text-lg py-6 hover:shadow-lg disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    AI is working its magic...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Clarify This Topic
                  </>
                )}
              </Button>

              {session.user?.role === 'STUDENT' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Free Plan:</strong> You have 3 clarifications remaining this month. 
                    <Link href="/billing" className="underline hover:text-yellow-600 ml-1">
                      Upgrade to Pro
                    </Link> for unlimited access.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Result Display */}
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ClarifyCard result={result} onSave={saveEntry} />
            </motion.div>
          )}
        </TabsContent>

        <TabsContent value="recent" className="space-y-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold font-poppins mb-6 text-slate-800">Recent Clarifications</h2>
            {savedEntries.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <Brain className="w-16 h-16 mx-auto mb-4 text-slate-400" />
                  <h3 className="text-xl font-semibold mb-2">No clarifications yet</h3>
                  <p className="text-slate-600">Start by clarifying your first topic!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {savedEntries.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ClarifyCard result={entry} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}