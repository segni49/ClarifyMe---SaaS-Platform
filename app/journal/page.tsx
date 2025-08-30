'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Search, Calendar, TrendingUp, Download, Filter, Eye, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface JournalEntry {
  id: string;
  topic: string;
  confusion: string;
  summary: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  createdAt: string;
  score?: number;
  totalQuestions?: number;
}

export default function JournalPage() {
  const { data: session, status } = useSession();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load entries from localStorage (in production, this would be from your database)
    const saved = localStorage.getItem('clarifyMe_entries');
    if (saved) {
      const parsedEntries = JSON.parse(saved).map((entry: any) => ({
        ...entry,
        createdAt: new Date(parseInt(entry.id)).toISOString(),
        score: Math.floor(Math.random() * 3) + 1,
        totalQuestions: 2
      }));
      setEntries(parsedEntries);
    }
    setIsLoading(false);
  }, []);

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.confusion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = filterDifficulty === 'all' || entry.difficulty === filterDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 border-green-300';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'advanced': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <BookOpen className="w-16 h-16 mx-auto mb-6 text-blue-900" />
        <h1 className="text-4xl font-bold font-poppins mb-4">Access Your Learning Journal</h1>
        <p className="text-xl text-slate-600 mb-8">Sign in to view your saved clarifications and track your progress.</p>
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
          Learning Journal
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Track your progress, revisit clarified topics, and continue your learning journey.
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-50 to-white border-0 shadow-md">
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-10 h-10 mx-auto mb-3 text-blue-600" />
            <div className="text-3xl font-bold text-slate-800">{entries.length}</div>
            <p className="text-slate-600">Topics Clarified</p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-50 to-white border-0 shadow-md">
          <CardContent className="p-6 text-center">
            <Calendar className="w-10 h-10 mx-auto mb-3 text-green-600" />
            <div className="text-3xl font-bold text-slate-800">7</div>
            <p className="text-slate-600">Days Active</p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-yellow-50 to-white border-0 shadow-md">
          <CardContent className="p-6 text-center">
            <BookOpen className="w-10 h-10 mx-auto mb-3 text-yellow-600" />
            <div className="text-3xl font-bold text-slate-800">
              {entries.reduce((acc, entry) => acc + (entry.score || 0), 0)}/{entries.length * 2}
            </div>
            <p className="text-slate-600">Quiz Score</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search your clarifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-600" />
                <select
                  value={filterDifficulty}
                  onChange={(e) => setFilterDifficulty(e.target.value)}
                  className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              
              {session.user?.role === 'PRO' && (
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Entries List */}
      {filteredEntries.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-slate-400" />
            <h3 className="text-xl font-semibold mb-2">
              {searchTerm ? 'No matching entries' : 'Your journal is empty'}
            </h3>
            <p className="text-slate-600 mb-6">
              {searchTerm 
                ? 'Try adjusting your search terms or filters.'
                : 'Start clarifying topics to build your learning journal!'
              }
            </p>
            {!searchTerm && (
              <Link href="/clarify">
                <Button className="gradient-primary text-white">
                  Clarify Your First Topic
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {filteredEntries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-white">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <CardTitle className="text-xl font-poppins">{entry.topic}</CardTitle>
                    <div className="flex items-center gap-3">
                      <Badge className={`${getDifficultyColor(entry.difficulty)} border font-medium`}>
                        {entry.difficulty}
                      </Badge>
                      <span className="text-sm text-slate-500">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-slate-600 mb-2"><strong>Confusion:</strong></p>
                    <p className="text-slate-700">{entry.confusion}</p>
                  </div>
                  
                  <div>
                    <p className="text-slate-700 leading-relaxed line-clamp-3">{entry.summary}</p>
                  </div>

                  {entry.score !== undefined && (
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span>Quiz Score: {entry.score}/{entry.totalQuestions}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Full
                    </Button>
                    <div className="text-sm text-slate-500">
                      Added {new Date(entry.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Upgrade CTA for non-PRO users */}
      {session.user?.role !== 'PRO' && entries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold font-poppins mb-4">Unlock Advanced Analytics</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Upgrade to Pro for detailed learning analytics, progress charts, and the ability to export your entire journal.
          </p>
          <Link href="/billing">
            <Button className="gradient-accent text-black font-semibold">
              Upgrade to Pro
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}