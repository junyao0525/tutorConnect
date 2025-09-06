'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/card';
import { Input } from '@/components/input';
import { Progress } from '@/components/progress';
import {
  Bell,
  BookOpen,
  Bot,
  Calendar,
  Clock,
  Download,
  Filter,
  GraduationCap,
  LibraryBig,
  LogOut,
  MessageCircle,
  Play,
  Search,
  Settings,
  Star,
  TrendingUp,
  Video
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function StudentDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const upcomingSessions = [
    {
      id: 1,
      tutor: 'Dr. Sarah Chen',
      subject: 'Mathematics',
      date: 'Today',
      time: '2:00 PM',
      duration: '60 min',
      avatar:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      status: 'confirmed'
    },
    {
      id: 2,
      tutor: 'Prof. Michael Johnson',
      subject: 'Physics',
      date: 'Tomorrow',
      time: '10:00 AM',
      duration: '90 min',
      avatar:
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      status: 'pending'
    }
  ];

  const recentSessions = [
    {
      id: 1,
      tutor: 'Emma Rodriguez',
      subject: 'Computer Science',
      date: 'Yesterday',
      duration: '45 min',
      rating: 5,
      status: 'completed'
    },
    {
      id: 2,
      tutor: 'Dr. James Wilson',
      subject: 'Chemistry',
      date: '3 days ago',
      duration: '60 min',
      rating: 4,
      status: 'completed'
    }
  ];

  const studyResources = [
    {
      id: 1,
      title: 'Calculus Practice Problems',
      type: 'PDF',
      subject: 'Mathematics',
      size: '2.4 MB',
      downloads: 324
    },
    {
      id: 2,
      title: 'Physics Formula Sheet',
      type: 'PDF',
      subject: 'Physics',
      size: '1.8 MB',
      downloads: 187
    },
    {
      id: 3,
      title: 'Python Programming Tutorial',
      type: 'Video',
      subject: 'Computer Science',
      duration: '45 min',
      views: 892
    }
  ];

  const progress = [
    {
      subject: 'Mathematics',
      progress: 75,
      sessions: 12,
      nextGoal: 'Complete Calculus module'
    },
    {
      subject: 'Physics',
      progress: 60,
      sessions: 8,
      nextGoal: 'Master wave mechanics'
    },
    {
      subject: 'Computer Science',
      progress: 90,
      sessions: 15,
      nextGoal: 'Build final project'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TutorConnect
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search tutors, subjects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop" />
                  <AvatarFallback>JS</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">John Smith</span>
              </div>
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, John!
          </h1>
          <p className="text-gray-600">
            Ready to continue your learning journey?
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Sessions</p>
                  <p className="text-3xl font-bold">47</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Hours Learned</p>
                  <p className="text-3xl font-bold">142</p>
                </div>
                <Clock className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Avg. Rating Given</p>
                  <p className="text-3xl font-bold">4.8</p>
                </div>
                <Star className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Active Subjects</p>
                  <p className="text-3xl font-bold">3</p>
                </div>
                <BookOpen className="w-8 h-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Sessions */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span>Upcoming Sessions</span>
                  </CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      router.push('student/sessions');
                    }}
                  >
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingSessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage
                            src={session.avatar}
                            alt={session.tutor}
                          />
                          <AvatarFallback>
                            {session.tutor
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {session.tutor}
                          </p>
                          <p className="text-sm text-gray-600">
                            {session.subject}
                          </p>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <span>{session.date}</span>
                            <span>•</span>
                            <span>{session.time}</span>
                            <span>•</span>
                            <span>{session.duration}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={
                            session.status === 'confirmed'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {session.status}
                        </Badge>
                        <Button
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Join
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Progress Tracking */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <span>Learning Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {progress.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-900">
                          {item.subject}
                        </h4>
                        <span className="text-sm text-gray-500">
                          {item.sessions} sessions
                        </span>
                      </div>
                      <Progress value={item.progress} className="h-2" />
                      <p className="text-sm text-gray-600">
                        Next goal: {item.nextGoal}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Study Resources */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    <span>Study Resources</span>
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studyResources.map((resource) => (
                    <div
                      key={resource.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          {resource.type === 'PDF' ? (
                            <BookOpen className="w-5 h-5 text-red-600" />
                          ) : (
                            <Play className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {resource.title}
                          </p>
                          <p className="text-sm text-gray-600">
                            {resource.subject}
                          </p>
                          <p className="text-xs text-gray-500">
                            {resource.type === 'PDF'
                              ? `${resource.size} • ${resource.downloads} downloads`
                              : `${resource.duration} • ${resource.views} views`}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        {resource.type === 'PDF' ? 'Download' : 'Watch'}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="student/find-tutors">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Search className="w-4 h-4 mr-2" />
                    Find New Tutor
                  </Button>
                </Link>
                <Link href="#">
                  <Button variant="outline" className="w-full">
                    <Bot className="w-4 h-4 mr-2" />
                    AI Chat
                  </Button>
                </Link>
                <Link href="student/sessions">
                  <Button variant="outline" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Session
                  </Button>
                </Link>
                <Link href="student/resources">
                  <Button variant="outline" className="w-full">
                    <LibraryBig className="w-4 h-4 mr-2" />
                    View Resources
                  </Button>
                </Link>
                <Link href="student/messages">
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Messages
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recent Sessions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSessions.map((session) => (
                    <div key={session.id} className="p-3 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-sm">{session.tutor}</p>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < session.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600">{session.subject}</p>
                      <p className="text-xs text-gray-500">
                        {session.date} • {session.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="font-medium text-blue-900">
                      Session Reminder
                    </p>
                    <p className="text-blue-700">
                      Math session with Dr. Chen starts in 2 hours
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="font-medium text-green-900">New Resource</p>
                    <p className="text-green-700">
                      Physics practice test uploaded
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="font-medium text-purple-900">Achievement</p>
                    <p className="text-purple-700">
                      You've completed 10 hours of study!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
