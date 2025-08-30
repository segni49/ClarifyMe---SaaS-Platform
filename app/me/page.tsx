'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Crown, 
  Calendar, 
  TrendingUp, 
  BookOpen, 
  Target,
  Settings,
  Bell,
  Shield,
  CreditCard,
  Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(session?.user?.name || '');
  const [email, setEmail] = useState(session?.user?.email || '');

  // Mock user stats
  const stats = {
    topicsClarified: 23,
    quizzesCompleted: 45,
    averageScore: 87,
    streakDays: 12,
    joinDate: '2024-12-15'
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
        <User className="w-16 h-16 mx-auto mb-6 text-blue-900" />
        <h1 className="text-4xl font-bold font-poppins mb-4">Access Your Profile</h1>
        <p className="text-xl text-slate-600 mb-8">Sign in to manage your account and view your learning progress.</p>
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
        className="mb-8"
      >
        {/* Profile Header */}
        <Card className="mb-8 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white border-0">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="w-24 h-24 ring-4 ring-white/20">
                <AvatarImage src={session.user?.image || ''} alt={session.user?.name || ''} />
                <AvatarFallback className="bg-white text-blue-900 text-2xl font-bold">
                  {session.user?.name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              
              <div className="text-center md:text-left flex-1">
                <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                  <h1 className="text-3xl font-bold font-poppins">{session.user?.name}</h1>
                  {session.user?.role === 'PRO' && (
                    <Badge className="gradient-accent text-black font-semibold">
                      <Crown className="w-3 h-3 mr-1" />
                      PRO
                    </Badge>
                  )}
                </div>
                <p className="text-blue-100 mb-4">{session.user?.email}</p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {new Date(stats.joinDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>{stats.streakDays} day streak</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="billing" className="flex items-center gap-2">
            <CreditCard className="w-4 h-4" />
            <span className="hidden sm:inline">Billing</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Learning Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Topics Clarified",
                value: stats.topicsClarified,
                icon: BookOpen,
                color: "blue",
                change: "+5 this week"
              },
              {
                title: "Quizzes Completed",
                value: stats.quizzesCompleted,
                icon: Target,
                color: "green",
                change: "+12 this week"
              },
              {
                title: "Average Score",
                value: `${stats.averageScore}%`,
                icon: TrendingUp,
                color: "yellow",
                change: "+3% this week"
              },
              {
                title: "Current Streak",
                value: `${stats.streakDays} days`,
                icon: Calendar,
                color: "purple",
                change: "Keep it up!"
              }
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                      stat.color === 'blue' ? 'bg-blue-100' :
                      stat.color === 'green' ? 'bg-green-100' :
                      stat.color === 'yellow' ? 'bg-yellow-100' : 'bg-purple-100'
                    }`}>
                      <stat.icon className={`w-6 h-6 ${
                        stat.color === 'blue' ? 'text-blue-600' :
                        stat.color === 'green' ? 'text-green-600' :
                        stat.color === 'yellow' ? 'text-yellow-600' : 'text-purple-600'
                      }`} />
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</div>
                    <div className="text-sm font-medium text-slate-600 mb-2">{stat.title}</div>
                    <div className="text-xs text-green-600">{stat.change}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "Clarified topic", subject: "Machine Learning Algorithms", time: "2 hours ago" },
                  { action: "Completed quiz", subject: "Quantum Physics", time: "1 day ago" },
                  { action: "Saved resource", subject: "Deep Learning Fundamentals", time: "2 days ago" },
                  { action: "Clarified topic", subject: "Financial Markets", time: "3 days ago" }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-800">{activity.action}</p>
                      <p className="text-sm text-slate-600">{activity.subject}</p>
                    </div>
                    <span className="text-sm text-slate-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-4">
                {isEditing ? (
                  <>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button className="gradient-primary text-white">
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setIsEditing(true)}>
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Subscription Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-4">
                  {session.user?.role === 'PRO' ? (
                    <Crown className="w-8 h-8 text-yellow-500" />
                  ) : (
                    <BookOpen className="w-8 h-8 text-slate-600" />
                  )}
                  <div>
                    <h3 className="text-lg font-semibold">{session.user?.role} Plan</h3>
                    <p className="text-sm text-slate-600">
                      {session.user?.role === 'PRO' ? 'Premium features unlocked' : 'Basic features included'}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-800">
                    {session.user?.role === 'PRO' ? '$9/month' : 'Free'}
                  </div>
                  <div className="text-sm text-slate-500">
                    {session.user?.role === 'PRO' ? 'Next billing: Jan 15' : 'No billing'}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                {session.user?.role !== 'PRO' ? (
                  <Link href="/billing">
                    <Button className="gradient-primary text-white">
                      Upgrade to Pro
                    </Button>
                  </Link>
                ) : (
                  <Button variant="outline" className="text-red-600 border-red-300 hover:bg-red-50">
                    Cancel Subscription
                  </Button>
                )}
                <Button variant="outline">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Payment Methods
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Email Notifications</h3>
                    <p className="text-sm text-slate-600">Receive updates about new features and learning tips</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Bell className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Privacy Settings</h3>
                    <p className="text-sm text-slate-600">Control how your data is used and shared</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Shield className="w-4 h-4 mr-2" />
                    Manage
                  </Button>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Data Export</h3>
                    <p className="text-sm text-slate-600">Download all your learning data and clarifications</p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={session.user?.role !== 'PRO'}
                  >
                    {session.user?.role === 'PRO' ? 'Download' : 'PRO Only'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Upgrade CTA for non-PRO users */}
      {session.user?.role !== 'PRO' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl p-8 text-white text-center"
        >
          <Crown className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
          <h2 className="text-3xl font-bold font-poppins mb-4">Unlock Your Full Potential</h2>
          <p className="text-blue-100 mb-6 text-lg max-w-2xl mx-auto">
            Upgrade to Pro for unlimited clarifications, advanced analytics, and premium resources.
          </p>
          <Link href="/billing">
            <Button className="gradient-accent text-black font-semibold text-lg px-8 py-3">
              Upgrade to Pro
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}