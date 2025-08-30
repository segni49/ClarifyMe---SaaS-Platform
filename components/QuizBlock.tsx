'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

interface Quiz {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface QuizBlockProps {
  quiz: Quiz[];
}

export function QuizBlock({ quiz }: QuizBlockProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const handleAnswerSelect = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    
    if (selectedAnswer === quiz[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
  };

  const currentQuiz = quiz[currentQuestion];
  const isLastQuestion = currentQuestion === quiz.length - 1;
  const isCorrect = selectedAnswer === currentQuiz.correct;

  if (currentQuestion >= quiz.length) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8">
          <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-600" />
          <h3 className="text-2xl font-bold font-poppins mb-2">Quiz Complete!</h3>
          <p className="text-lg text-slate-600 mb-4">
            You scored {score} out of {quiz.length} questions correct
          </p>
          <div className="w-full bg-slate-200 rounded-full h-3 mb-6">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(score / quiz.length) * 100}%` }}
            ></div>
          </div>
          <Button onClick={resetQuiz} className="gradient-primary text-white">
            Retake Quiz
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-0">
      <CardContent className="p-6">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-slate-600">
              Question {currentQuestion + 1} of {quiz.length}
            </span>
            <div className="w-32 bg-slate-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / quiz.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <h3 className="text-xl font-semibold font-poppins mb-6 text-slate-800">
            {currentQuiz.question}
          </h3>
        </div>

        <div className="space-y-3 mb-6">
          {currentQuiz.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => !showResult && handleAnswerSelect(index)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                showResult
                  ? index === currentQuiz.correct
                    ? 'bg-green-100 border-green-500 text-green-800'
                    : selectedAnswer === index
                    ? 'bg-red-100 border-red-500 text-red-800'
                    : 'bg-slate-100 border-slate-200 text-slate-600'
                  : selectedAnswer === index
                  ? 'bg-blue-100 border-blue-500 text-blue-800'
                  : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-blue-50'
              } ${!showResult ? 'cursor-pointer' : 'cursor-default'}`}
              disabled={showResult}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                  showResult && index === currentQuiz.correct
                    ? 'bg-green-500 border-green-500 text-white'
                    : showResult && selectedAnswer === index && index !== currentQuiz.correct
                    ? 'bg-red-500 border-red-500 text-white'
                    : selectedAnswer === index
                    ? 'bg-blue-500 border-blue-500 text-white'
                    : 'border-slate-300'
                }`}>
                  {showResult && index === currentQuiz.correct ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : showResult && selectedAnswer === index && index !== currentQuiz.correct ? (
                    <XCircle className="w-4 h-4" />
                  ) : (
                    String.fromCharCode(65 + index)
                  )}
                </div>
                <span className="flex-1">{option}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-lg mb-6 ${
              isCorrect 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <Lightbulb className={`w-5 h-5 mt-0.5 ${isCorrect ? 'text-green-600' : 'text-red-600'}`} />
              <div>
                <p className={`font-semibold mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                  {isCorrect ? 'Correct!' : 'Not quite right.'}
                </p>
                <p className={`${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                  {currentQuiz.explanation}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            {onSave && (
              <Button onClick={onSave} variant="outline" size="sm">
                <BookmarkPlus className="w-4 h-4 mr-2" />
                Save
              </Button>
            )}
          </div>
          
          <div className="space-x-3">
            {!showResult ? (
              <Button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="gradient-primary text-white"
              >
                Submit Answer
              </Button>
            ) : (
              <Button
                onClick={isLastQuestion ? () => setCurrentQuestion(quiz.length) : handleNextQuestion}
                className="gradient-primary text-white"
              >
                {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}