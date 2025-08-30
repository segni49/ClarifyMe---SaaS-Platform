'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { BookOpen, Clock, Award, BookmarkPlus, ExternalLink, FileText } from 'lucide-react';
import { QuizBlock } from './QuizBlock';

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

interface ClarifyCardProps {
  result: ClarificationResult;
  onSave?: () => void;
}

export function ClarifyCard({ result, onSave }: ClarifyCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 border-green-300';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'advanced': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'book': return BookOpen;
      case 'video': return FileText;
      case 'article': return FileText;
      default: return FileText;
    }
  };

  return (
    <Card className="max-w-4xl mx-auto bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <CardTitle className="text-2xl font-poppins text-slate-800">{result.topic}</CardTitle>
          <div className="flex items-center gap-3">
            <Badge className={`${getDifficultyColor(result.difficulty)} border font-medium`}>
              {result.difficulty}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-slate-600">
              <Clock className="w-4 h-4" />
              {result.estimatedTime} min read
            </div>
          </div>
        </div>
        <div className="bg-slate-100 rounded-lg p-3 mt-4">
          <p className="text-sm text-slate-700">
            <strong>Your confusion:</strong> {result.confusion}
          </p>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-8">
        {/* Summary Section */}
        <div>
          <h3 className="text-xl font-semibold font-poppins mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            Simplified Explanation
          </h3>
          <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
            <p className="text-slate-700 leading-relaxed text-lg">{result.summary}</p>
          </div>
        </div>

        {/* Key Points */}
        <div>
          <h3 className="text-xl font-semibold font-poppins mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            Key Takeaways
          </h3>
          <div className="grid gap-3">
            {result.keyPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg border border-slate-100"
              >
                <div className="w-6 h-6 bg-blue-900 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">
                  {index + 1}
                </div>
                <p className="text-slate-700 flex-1">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Quiz Section */}
        <div>
          <h3 className="text-xl font-semibold font-poppins mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-green-600" />
            Test Your Understanding
          </h3>
          <QuizBlock quiz={result.quiz} />
        </div>

        <Separator />

        {/* Resources */}
        <div>
          <h3 className="text-xl font-semibold font-poppins mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-600" />
            Recommended Resources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.resources.map((resource, index) => {
              const Icon = getResourceIcon(resource.type);
              return (
                <Card key={index} className="hover:shadow-md transition-all duration-200 border border-slate-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-5 h-5 text-slate-600" />
                      <Badge variant="outline" className="capitalize">
                        {resource.type}
                      </Badge>
                    </div>
                    <h4 className="font-semibold mb-2 line-clamp-2">{resource.title}</h4>
                    <Button size="sm" variant="outline" className="w-full">
                      View Resource <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          {onSave && (
            <Button onClick={onSave} variant="outline" className="flex-1">
              <BookmarkPlus className="w-4 h-4 mr-2" />
              Save to Journal
            </Button>
          )}
          <Button className="flex-1 gradient-primary text-white">
            <ExternalLink className="w-4 h-4 mr-2" />
            Share Clarification
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}