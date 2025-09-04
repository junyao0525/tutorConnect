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
import {
  Calendar,
  Clock,
  Video,
  MessageCircle,
  Star,
  ArrowLeft,
  Eye,
  Download,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

export default function StudentSessions() {
  const upcomingSessions = [
    {
      id: 1,
      tutor: 'Dr. Sarah Chen',
      subject: 'Mathematics',
      topic: 'Calculus - Derivatives',
      date: '2024-01-20',
      time: '2:00 PM',
      duration: '60 min',
      avatar:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      status: 'confirmed',
      sessionType: 'Regular Session',
      sessionLink: '/session/join/123',
      canJoin: false, // Join button available 15 minutes before
      timeUntil: '2 hours'
    },
    {
      id: 2,
      tutor: 'Prof. Michael Johnson',
      subject: 'Physics',
      topic: 'Quantum Mechanics',
      date: '2024-01-22',
      time: '10:00 AM',
      duration: '90 min',
      avatar:
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      status: 'pending',
      sessionType: 'Exam Prep',
      canJoin: false,
      timeUntil: '2 days'
    }
  ];

  const completedSessions = [
    {
      id: 1,
      tutor: 'Emma Rodriguez',
      subject: 'Computer Science',
      topic: 'Python Programming',
      date: '2024-01-15',
      duration: '45 min',
      rating: 5,
      myRating: null,
      feedback: '',
      recordingUrl: '/recordings/session-001.mp4',
      resources: ['Python Basics Notes.pdf', 'Practice Exercises.zip']
    },
    {
      id: 2,
      tutor: 'Dr. James Wilson',
      subject: 'Chemistry',
      topic: 'Organic Chemistry',
      date: '2024-01-12',
      duration: '60 min',
      rating: 4,
      myRating: 4,
      feedback: 'Great explanation of molecular structures!',
      recordingUrl: '/recordings/session-002.mp4',
      resources: ['Organic Chem Summary.pdf']
    }
  ];

  const [selectedRating, setSelectedRating] = useState<{
    [key: number]: number;
  }>({});
  const [feedback, setFeedback] = useState<{ [key: number]: string }>({});

  const handleRateSession = (sessionId: number, rating: number) => {
    setSelectedRating((prev) => ({ ...prev, [sessionId]: rating }));
  };

  const submitRating = (sessionId: number) => {
    console.log(
      'Submitting rating:',
      selectedRating[sessionId],
      feedback[sessionId]
    );
    // Handle rating submission
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/student">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Sessions</h1>
              <p className="text-gray-600">Manage your tutoring sessions</p>
            </div>
          </div>
          <Link href="/dashboard/student/find-tutors">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Book New Session
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upcoming">Upcoming Sessions</TabsTrigger>
            <TabsTrigger value="completed">Completed Sessions</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled Sessions</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid gap-6">
              {upcomingSessions.map((session) => (
                <Card
                  key={session.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <Avatar className="w-16 h-16">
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

                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">
                                {session.tutor}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {session.subject} • {session.sessionType}
                              </p>
                            </div>
                            <Badge
                              variant={
                                session.status === 'confirmed'
                                  ? 'default'
                                  : 'secondary'
                              }
                            >
                              {session.status}
                            </Badge>
                          </div>

                          <div className="space-y-1 text-sm text-gray-600 mb-4">
                            <p>
                              <strong>Topic:</strong> {session.topic}
                            </p>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>{session.date}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>
                                  {session.time} ({session.duration})
                                </span>
                              </div>
                            </div>
                            <p className="text-green-600">
                              Starts in {session.timeUntil}
                            </p>
                          </div>

                          <div className="flex items-center space-x-3">
                            {session.canJoin ? (
                              <Link href={session.sessionLink || '#'}>
                                <Button className="bg-green-600 hover:bg-green-700">
                                  <Video className="w-4 h-4 mr-2" />
                                  Join Session
                                </Button>
                              </Link>
                            ) : (
                              <Button disabled className="bg-gray-300">
                                <Clock className="w-4 h-4 mr-2" />
                                Available 15 min before
                              </Button>
                            )}

                            <Button variant="outline" size="sm">
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Message Tutor
                            </Button>

                            <Button variant="outline" size="sm">
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Reschedule
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <div className="grid gap-6">
              {completedSessions.map((session) => (
                <Card
                  key={session.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage
                          src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
                          alt={session.tutor}
                        />
                        <AvatarFallback>
                          {session.tutor
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              {session.tutor}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {session.subject}
                            </p>
                          </div>
                          <Badge
                            variant="outline"
                            className="text-green-600 border-green-600"
                          >
                            Completed
                          </Badge>
                        </div>

                        <div className="space-y-1 text-sm text-gray-600 mb-4">
                          <p>
                            <strong>Topic:</strong> {session.topic}
                          </p>
                          <p>
                            <strong>Date:</strong> {session.date} •{' '}
                            {session.duration}
                          </p>
                        </div>

                        {/* Session Resources */}
                        {session.resources && session.resources.length > 0 && (
                          <div className="mb-4">
                            <p className="text-sm font-medium text-gray-700 mb-2">
                              Session Resources:
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {session.resources.map((resource, index) => (
                                <Button key={index} variant="outline" size="sm">
                                  <Download className="w-3 h-3 mr-1" />
                                  {resource}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Recording */}
                        {session.recordingUrl && (
                          <div className="mb-4">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-2" />
                              View Recording
                            </Button>
                          </div>
                        )}

                        {/* Rating Section */}
                        {!session.myRating ? (
                          <div className="bg-blue-50 p-4 rounded-lg">
                            <p className="text-sm font-medium text-blue-900 mb-2">
                              Rate this session:
                            </p>
                            <div className="flex items-center space-x-2 mb-3">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  onClick={() =>
                                    handleRateSession(session.id, star)
                                  }
                                  className="focus:outline-none"
                                >
                                  <Star
                                    className={`w-5 h-5 ${
                                      (selectedRating[session.id] || 0) >= star
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                            <textarea
                              placeholder="Share your feedback (optional)..."
                              value={feedback[session.id] || ''}
                              onChange={(e) =>
                                setFeedback((prev) => ({
                                  ...prev,
                                  [session.id]: e.target.value
                                }))
                              }
                              className="w-full p-2 text-sm border rounded-md mb-2"
                              rows={2}
                            />
                            <Button
                              size="sm"
                              onClick={() => submitRating(session.id)}
                              disabled={!selectedRating[session.id]}
                            >
                              Submit Rating
                            </Button>
                          </div>
                        ) : (
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-sm text-gray-600">
                                Your rating:
                              </span>
                              <div className="flex items-center space-x-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`w-4 h-4 ${
                                      session.myRating >= star
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            {session.feedback && (
                              <p className="text-sm text-gray-700 italic">
                                "{session.feedback}"
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="cancelled">
            <Card>
              <CardContent className="text-center py-12">
                <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Cancelled Sessions
                </h3>
                <p className="text-gray-600">
                  You haven't cancelled any sessions yet.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
