'use client';

import { useState } from 'react';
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
import { Input } from '@/components/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import { Progress } from '@/components/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/select';
import {
  Users,
  GraduationCap,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Search,
  Filter,
  Settings,
  Bell,
  LogOut,
  Shield,
  BookOpen,
  MessageCircle,
  BarChart3,
  Clock,
  Star
} from 'lucide-react';

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const platformStats = {
    totalUsers: 3276,
    totalTutors: 429,
    totalStudents: 2847,
    totalSessions: 15230,
    monthlyRevenue: 127500,
    averageRating: 4.8,
    activeSessionsNow: 23,
    pendingVerifications: 12
  };

  const pendingTutors = [
    {
      id: 1,
      name: 'Dr. Jennifer Adams',
      email: 'jennifer.adams@email.com',
      subject: 'Chemistry',
      qualifications: 'PhD in Chemistry, 8 years experience',
      submittedDate: '2 days ago',
      documents: ['CV', 'Certificates', 'ID'],
      status: 'pending'
    },
    {
      id: 2,
      name: 'Prof. Robert Kim',
      email: 'robert.kim@email.com',
      subject: 'Physics',
      qualifications: 'PhD in Physics, Professor at MIT',
      submittedDate: '1 day ago',
      documents: ['CV', 'Certificates', 'ID', 'References'],
      status: 'pending'
    }
  ];

  const recentSessions = [
    {
      id: 1,
      student: 'Alice Johnson',
      tutor: 'Dr. Sarah Chen',
      subject: 'Mathematics',
      date: '2024-01-15',
      duration: '60 min',
      status: 'completed',
      rating: 5,
      earnings: 45
    },
    {
      id: 2,
      student: 'Bob Smith',
      tutor: 'Prof. Michael Johnson',
      subject: 'Physics',
      date: '2024-01-15',
      duration: '90 min',
      status: 'in-progress',
      earnings: 75
    }
  ];

  const reportedIssues = [
    {
      id: 1,
      type: 'Technical',
      reporter: 'Alice Johnson',
      issue: 'Video call disconnection during session',
      priority: 'high',
      status: 'investigating',
      date: '1 hour ago'
    },
    {
      id: 2,
      type: 'Conduct',
      reporter: 'Emma Davis',
      issue: 'Inappropriate behavior during session',
      priority: 'urgent',
      status: 'pending',
      date: '3 hours ago'
    }
  ];

  const platformResources = [
    {
      id: 1,
      title: 'Advanced Calculus Guide',
      uploader: 'Dr. Sarah Chen',
      subject: 'Mathematics',
      downloads: 234,
      status: 'approved',
      uploadDate: '2024-01-10'
    },
    {
      id: 2,
      title: 'Physics Lab Manual',
      uploader: 'Prof. Michael Johnson',
      subject: 'Physics',
      downloads: 156,
      status: 'pending',
      uploadDate: '2024-01-14'
    }
  ];

  const handleApproveTutor = (tutorId: number) => {
    console.log(`Approving tutor ${tutorId}`);
    // Handle tutor approval
  };

  const handleRejectTutor = (tutorId: number) => {
    console.log(`Rejecting tutor ${tutorId}`);
    // Handle tutor rejection
  };

  const handleResolveIssue = (issueId: number) => {
    console.log(`Resolving issue ${issueId}`);
    // Handle issue resolution
  };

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
                TutorConnect Admin
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search users, sessions..."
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
                  <AvatarImage src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">Admin User</span>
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
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Manage and monitor the TutorConnect platform
          </p>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Users</p>
                  <p className="text-3xl font-bold">
                    {platformStats.totalUsers.toLocaleString()}
                  </p>
                  <p className="text-blue-200 text-xs">+12% this month</p>
                </div>
                <Users className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Monthly Revenue</p>
                  <p className="text-3xl font-bold">
                    ${(platformStats.monthlyRevenue / 1000).toFixed(0)}K
                  </p>
                  <p className="text-green-200 text-xs">+8% this month</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Total Sessions</p>
                  <p className="text-3xl font-bold">
                    {(platformStats.totalSessions / 1000).toFixed(1)}K
                  </p>
                  <p className="text-purple-200 text-xs">+15% this month</p>
                </div>
                <Calendar className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm">Active Sessions</p>
                  <p className="text-3xl font-bold">
                    {platformStats.activeSessionsNow}
                  </p>
                  <p className="text-yellow-200 text-xs">Right now</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tutors">Tutors</TabsTrigger>
            <TabsTrigger value="sessions">Sessions</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Pending Tutor Verifications */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <Shield className="w-5 h-5 text-orange-600" />
                        <span>Pending Tutor Verifications</span>
                      </CardTitle>
                      <Badge variant="secondary">{pendingTutors.length}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pendingTutors.map((tutor) => (
                        <div
                          key={tutor.id}
                          className="p-4 rounded-lg border hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">
                                {tutor.name}
                              </p>
                              <p className="text-sm text-gray-600">
                                {tutor.email}
                              </p>
                              <p className="text-sm text-gray-600">
                                {tutor.subject}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {tutor.qualifications}
                              </p>
                            </div>
                            <div className="text-xs text-gray-500">
                              {tutor.submittedDate}
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex space-x-1">
                              {tutor.documents.map((doc) => (
                                <Badge
                                  key={doc}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {doc}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  console.log(`View tutor ${tutor.id}`)
                                }
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 border-red-600 hover:bg-red-50"
                                onClick={() => handleRejectTutor(tutor.id)}
                              >
                                <XCircle className="w-3 h-3 mr-1" />
                                Reject
                              </Button>
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleApproveTutor(tutor.id)}
                              >
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Approve
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Stats & Actions */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Platform Health</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Server Uptime</span>
                        <span className="text-green-600">99.9%</span>
                      </div>
                      <Progress value={99.9} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>User Satisfaction</span>
                        <span className="text-blue-600">
                          {platformStats.averageRating}/5
                        </span>
                      </div>
                      <Progress
                        value={(platformStats.averageRating / 5) * 100}
                        className="h-2"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Response Rate</span>
                        <span className="text-purple-600">94%</span>
                      </div>
                      <Progress value={94} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Reported Issues</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {reportedIssues.map((issue) => (
                        <div key={issue.id} className="p-3 rounded-lg border">
                          <div className="flex items-start justify-between mb-2">
                            <Badge
                              variant={
                                issue.priority === 'urgent'
                                  ? 'destructive'
                                  : issue.priority === 'high'
                                  ? 'default'
                                  : 'secondary'
                              }
                              className="text-xs"
                            >
                              {issue.priority}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {issue.date}
                            </span>
                          </div>
                          <p className="text-sm font-medium">{issue.type}</p>
                          <p className="text-xs text-gray-600 mb-2">
                            {issue.issue}
                          </p>
                          <p className="text-xs text-gray-500">
                            by {issue.reporter}
                          </p>
                          <Button
                            size="sm"
                            className="w-full mt-2"
                            variant="outline"
                            onClick={() => handleResolveIssue(issue.id)}
                          >
                            Resolve
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="sessions" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Sessions</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Filter" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div>
                          <p className="font-medium text-gray-900">
                            {session.student} ↔ {session.tutor}
                          </p>
                          <p className="text-sm text-gray-600">
                            {session.subject} • {session.date}
                          </p>
                          <p className="text-xs text-gray-500">
                            {session.duration}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge
                          variant={
                            session.status === 'completed'
                              ? 'default'
                              : session.status === 'in-progress'
                              ? 'secondary'
                              : 'outline'
                          }
                        >
                          {session.status}
                        </Badge>
                        {session.rating && (
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{session.rating}</span>
                          </div>
                        )}
                        <span className="text-sm font-semibold text-green-600">
                          ${session.earnings}
                        </span>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    <span>Platform Resources</span>
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {platformResources.map((resource) => (
                    <div
                      key={resource.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {resource.title}
                          </p>
                          <p className="text-sm text-gray-600">
                            by {resource.uploader}
                          </p>
                          <p className="text-xs text-gray-500">
                            {resource.subject} • {resource.downloads} downloads
                            • {resource.uploadDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={
                            resource.status === 'approved'
                              ? 'default'
                              : 'secondary'
                          }
                        >
                          {resource.status}
                        </Badge>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          Review
                        </Button>
                        {resource.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 border-red-600 hover:bg-red-50"
                            >
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    <span>Usage Analytics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Detailed platform usage metrics and trends
                  </p>
                  <Button className="w-full">Generate Report</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <span>Financial Report</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Revenue, payments, and financial analytics
                  </p>
                  <Button className="w-full">Generate Report</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    <span>User Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    User engagement and activity patterns
                  </p>
                  <Button className="w-full">Generate Report</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
