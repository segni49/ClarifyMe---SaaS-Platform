'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Video, FileText, Search, Star, ExternalLink, Loader2, Crown } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Resource {
  id: string;
  title: string;
  type: 'book' | 'video' | 'article' | 'course';
  description: string;
  author: string;
  rating: number;
  price: string;
  category: string;
  isPremium: boolean;
  affiliateUrl: string;
  imageUrl?: string;
}

export default function ResourcesPage() {
  const { data: session, status } = useSession();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  // Mock resources data
  const [resources] = useState<Resource[]>([
    {
      id: '1',
      title: 'The Art of Learning',
      type: 'book',
      description: 'Master the principles of effective learning and skill acquisition through proven methods.',
      author: 'Josh Waitzkin',
      rating: 4.8,
      price: '$15.99',
      category: 'Learning Techniques',
      isPremium: false,
      affiliateUrl: '#',
      imageUrl: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      title: 'Deep Learning Fundamentals',
      type: 'course',
      description: 'Comprehensive course covering neural networks, machine learning, and AI applications.',
      author: 'TechAcademy',
      rating: 4.9,
      price: '$89.99',
      category: 'Technology',
      isPremium: true,
      affiliateUrl: '#',
      imageUrl: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '3',
      title: 'Quantum Physics Made Simple',
      type: 'video',
      description: 'Visual explanations of quantum mechanics concepts with real-world applications.',
      author: 'ScienceVids',
      rating: 4.7,
      price: 'Free',
      category: 'Science',
      isPremium: false,
      affiliateUrl: '#',
      imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '4',
      title: 'Advanced Memory Techniques',
      type: 'article',
      description: 'Research-backed strategies for improving memory retention and recall.',
      author: 'Dr. Memory',
      rating: 4.6,
      price: 'Free',
      category: 'Learning Techniques',
      isPremium: true,
      affiliateUrl: '#'
    },
    {
      id: '5',
      title: 'Financial Markets Explained',
      type: 'book',
      description: 'Complete guide to understanding stocks, bonds, and investment strategies.',
      author: 'Jane Investment',
      rating: 4.5,
      price: '$22.99',
      category: 'Finance',
      isPremium: false,
      affiliateUrl: '#',
      imageUrl: 'https://images.pexels.com/photos/6802042/pexels-photo-6802042.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '6',
      title: 'Creative Problem Solving',
      type: 'course',
      description: 'Learn systematic approaches to tackle complex problems across any domain.',
      author: 'Innovation Institute',
      rating: 4.8,
      price: '$67.99',
      category: 'Problem Solving',
      isPremium: true,
      affiliateUrl: '#',
      imageUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ]);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const categories = ['all', ...new Set(resources.map(r => r.category))];
  
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const hasAccess = !resource.isPremium || session.user?.role === 'PRO';
    
    return matchesSearch && matchesCategory && hasAccess;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'book': return BookOpen;
      case 'video': return Video;
      case 'course': return Video;
      case 'article': return FileText;
      default: return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'book': return 'bg-blue-100 text-blue-800';
      case 'video': return 'bg-red-100 text-red-800';
      case 'course': return 'bg-purple-100 text-purple-800';
      case 'article': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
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
        <h1 className="text-4xl font-bold font-poppins mb-4">Discover Learning Resources</h1>
        <p className="text-xl text-slate-600 mb-8">Sign in to access curated books, courses, and articles for deeper learning.</p>
        <Link href="/auth/signin">
          <Button className="gradient-primary text-white px-8 py-3">Sign In to Continue</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-4 bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
          Learning Resources
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Discover curated books, courses, and articles to deepen your understanding of any topic.
        </p>
      </motion.div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search resources by title, author, or topic..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "gradient-primary text-white" : ""}
                >
                  {category === 'all' ? 'All Categories' : category}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredResources.map((resource, index) => {
          const TypeIcon = getTypeIcon(resource.type);
          return (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 bg-white overflow-hidden">
                {resource.imageUrl && (
                  <div className="h-48 bg-gradient-to-br from-slate-200 to-slate-300 relative overflow-hidden">
                    <img 
                      src={resource.imageUrl} 
                      alt={resource.title}
                      className="w-full h-full object-cover"
                    />
                    {resource.isPremium && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-yellow-500 text-black font-semibold">
                          <Crown className="w-3 h-3 mr-1" />
                          PRO
                        </Badge>
                      </div>
                    )}
                  </div>
                )}
                
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <Badge className={`${getTypeColor(resource.type)} capitalize`}>
                      <TypeIcon className="w-3 h-3 mr-1" />
                      {resource.type}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{resource.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg font-poppins line-clamp-2">{resource.title}</CardTitle>
                  <p className="text-sm text-slate-600">by {resource.author}</p>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-slate-700 mb-4 line-clamp-3">{resource.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold text-slate-800">
                      {resource.price}
                    </div>
                    <Button 
                      size="sm" 
                      className="gradient-primary text-white hover:shadow-lg"
                    >
                      View Resource <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Upgrade CTA for non-PRO users */}
      {session.user?.role !== 'PRO' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-900 via-blue-900 to-blue-800 rounded-2xl p-8 text-white text-center"
        >
          <Crown className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
          <h2 className="text-3xl font-bold font-poppins mb-4">Unlock Premium Resources</h2>
          <p className="text-blue-100 mb-6 text-lg max-w-2xl mx-auto">
            Get access to exclusive courses, advanced tutorials, and premium learning materials curated by experts.
          </p>
          <Link href="/billing">
            <Button className="gradient-accent text-black font-semibold text-lg px-8 py-3 hover:shadow-xl">
              Upgrade to Pro
            </Button>
          </Link>
        </motion.div>
      )}

      {filteredResources.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-slate-400" />
            <h3 className="text-xl font-semibold mb-2">No resources found</h3>
            <p className="text-slate-600">Try adjusting your search terms or category filters.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}