'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/card';
import { Badge } from '@/components/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import { Switch } from '@/components/switch';
import {
  Calendar,
  Clock,
  DollarSign,
  Star,
  Users,
  TrendingUp,
  BookOpen,
  Video,
  MessageCircle,
  Upload,
  GraduationCap,
  Settings,
  Bell,
  LogOut,
  CheckCircle,
  AlertCircle,
  FileText,
  Eye
} from 'lucide-react';

export default function TutorDashboard() {
  const [isAvailable, setIsAvailable] = useState(true);

  const upcomingSessions = [
    {
      id: 1,
      student: 'Alice Johnson',
      subject: 'Mathematics',
      date: 'Today',
      time: '2:00 PM',
      duration: '60 min',
      avatar:
        'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      status: 'confirmed',
      sessionType: 'Regular'
    },
    {
      id: 2,
      student: 'Bob Smith',
      subject: 'Mathematics',
      date: 'Tomorrow',
      time: '10:00 AM',
      duration: '90 min',
      avatar:
        'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      status: 'pending',
      sessionType: 'Exam Prep'
    }
  ];

  const recentSessions = [
    {
      id: 1,
      student: 'Emma Davis',
      subject: 'Mathematics',
      date: 'Yesterday',
      duration: '45 min',
      rating: 5,
      feedback: 'Excellent explanation of calculus concepts!',
      earnings: 45
    },
    {
      id: 2,
      student: 'John Wilson',
      subject: 'Mathematics',
      date: '2 days ago',
      duration: '60 min',
      rating: 4,
      feedback: 'Very helpful with algebra problems.',
      earnings: 50
    }
  ];

  const monthlyStats = {
    totalSessions: 23,
    totalEarnings: 1150,
    averageRating: 4.8,
    totalStudents: 15,
    hoursTeaching: 34.5,
    responseRate: 98
  };

  const pendingBookings = [
    {
      id: 1,
      student: 'Sarah Chen',
      subject: 'Mathematics',
      preferredTime: 'Wed 3:00 PM',
      duration: '60 min',
      message: 'Need help with calculus derivatives',
      rate: 45
    },
    {
      id: 2,
      student: 'Mike Rodriguez',
      subject: 'Mathematics',
      preferredTime: 'Fri 1:00 PM',
      duration: '90 min',
      message: 'Exam preparation for linear algebra',
      rate: 50
    }
  ];

  const resources = [
    {
      id: 1,
      title: 'Calculus Problem Sets',
      type: 'PDF',
      subject: 'Mathematics',
      uploads: 1,
      downloads: 45,
      status: 'active'
    },
    {
      id: 2,
      title: 'Algebra Practice Tests',
      type: 'PDF',
      subject: 'Mathematics',
      uploads: 3,
      downloads: 89,
      status: 'active'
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
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Available</span>
                <Switch
                  checked={isAvailable}
                  onCheckedChange={setIsAvailable}
                />
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop" />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">Dr. Sarah Chen</span>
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
            Welcome back, Dr. Chen!
          </h1>
          <p className="text-gray-600">Ready to inspire minds today?</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">This Month</p>
                  <p className="text-2xl font-bold">
                    ${monthlyStats.totalEarnings}
                  </p>
                </div>
                <DollarSign className="w-6 h-6 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Sessions</p>
                  <p className="text-2xl font-bold">
                    {monthlyStats.totalSessions}
                  </p>
                </div>
                <Calendar className="w-6 h-6 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Students</p>
                  <p className="text-2xl font-bold">
                    {monthlyStats.totalStudents}
                  </p>
                </div>
                <Users className="w-6 h-6 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm">Rating</p>
                  <p className="text-2xl font-bold">
                    {monthlyStats.averageRating}
                  </p>
                </div>
                <Star className="w-6 h-6 text-yellow-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm">Hours</p>
                  <p className="text-2xl font-bold">
                    {monthlyStats.hoursTeaching}
                  </p>
                </div>
                <Clock className="w-6 h-6 text-red-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm">Response</p>
                  <p className="text-2xl font-bold">
                    {monthlyStats.responseRate}%
                  </p>
                </div>
                <TrendingUp className="w-6 h-6 text-indigo-200" />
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
                  <Button variant="outline" size="sm">
                    View Schedule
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
                            alt={session.student}
                          />
                          <AvatarFallback>
                            {session.student
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {session.student}
                          </p>
                          <p className="text-sm text-gray-600">
                            {session.subject} • {session.sessionType}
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
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Start
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Sessions with Feedback */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>Recent Sessions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSessions.map((session) => (
                    <div key={session.id} className="p-4 rounded-lg border">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-medium text-gray-900">
                            {session.student}
                          </p>
                          <p className="text-sm text-gray-600">
                            {session.subject} • {session.date}
                          </p>
                          <div className="flex items-center space-x-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < session.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">
                            ${session.earnings}
                          </p>
                          <p className="text-sm text-gray-500">
                            {session.duration}
                          </p>
                        </div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-gray-700 italic">
                          "{session.feedback}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Resources Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    <span>My Resources</span>
                  </CardTitle>
                  <Button
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload New
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resources.map((resource) => (
                    <div
                      key={resource.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {resource.title}
                          </p>
                          <p className="text-sm text-gray-600">
                            {resource.subject}
                          </p>
                          <p className="text-xs text-gray-500">
                            {resource.downloads} downloads • {resource.uploads}{' '}
                            files
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant="outline"
                          className="text-green-600 border-green-600"
                        >
                          Active
                        </Badge>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pending Bookings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Pending Bookings</span>
                  <Badge variant="secondary">{pendingBookings.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingBookings.map((booking) => (
                    <div key={booking.id} className="p-3 rounded-lg border">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-sm">
                            {booking.student}
                          </p>
                          <p className="text-xs text-gray-600">
                            {booking.subject}
                          </p>
                          <p className="text-xs text-gray-500">
                            {booking.preferredTime} • {booking.duration}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-green-600">
                          ${booking.rate}
                        </p>
                      </div>
                      <p className="text-xs text-gray-600 mb-3 bg-gray-50 p-2 rounded">
                        "{booking.message}"
                      </p>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-xs"
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 text-xs"
                        >
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <Calendar className="w-4 h-4 mr-2" />
                  Set Availability
                </Button>
                <Button variant="outline" className="w-full">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Messages
                </Button>
                <Button variant="outline" className="w-full">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                <Button variant="outline" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Resource
                </Button>
              </CardContent>
            </Card>

            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                    <span>2:00 PM - Alice Johnson</span>
                    <Badge variant="outline">Math</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span>4:30 PM - Free Slot</span>
                    <Badge variant="secondary">Available</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                    <span>6:00 PM - Review & Planning</span>
                    <Badge variant="outline">Personal</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sessions Completed</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hours Taught</span>
                    <span className="font-semibold">18.5h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Earnings</span>
                    <span className="font-semibold text-green-600">$825</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Response Rate</span>
                    <span className="font-semibold">100%</span>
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
