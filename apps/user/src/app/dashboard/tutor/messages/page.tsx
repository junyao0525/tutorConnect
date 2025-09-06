'use client';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/card';
import { Input } from '@/components/input';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Clock,
  MoreVertical,
  Phone,
  Send,
  Star,
  TrendingUp,
  UserPlus,
  Video
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface Message {
  id: number;
  sender: string;
  senderId: number;
  text: string;
  timestamp: string;
  isOwn: boolean;
}

interface Student {
  id: number;
  name: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: string;
  grade: string;
  subject: string;
  performance: 'Excellent' | 'Good' | 'Average' | 'Needs Improvement';
  nextSession?: string;
  recentActivity: string;
}

export default function TutorMessages() {
  // Store conversations for each student
  const [conversations, setConversations] = useState<Record<number, Message[]>>(
    {
      1: [
        // Alex Johnson (Student)
        {
          id: 1,
          sender: 'Alex Johnson',
          senderId: 1,
          text: "Hi Dr. Chen! I'm having trouble with the calculus derivatives homework. Could you help me understand the chain rule?",
          timestamp: '2:30 PM',
          isOwn: false
        },
        {
          id: 2,
          sender: 'You',
          senderId: 0,
          text: "Hi Alex! Of course, I'd be happy to help with the chain rule. Let me explain it step by step. The chain rule is used when you have a function inside another function.",
          timestamp: '2:35 PM',
          isOwn: true
        },
        {
          id: 3,
          sender: 'Alex Johnson',
          senderId: 1,
          text: "That makes sense! So for f(g(x)), the derivative would be f'(g(x)) * g'(x)?",
          timestamp: '2:38 PM',
          isOwn: false
        },
        {
          id: 4,
          sender: 'You',
          senderId: 0,
          text: "Exactly! You've got it. Would you like me to send you some practice problems to reinforce this concept?",
          timestamp: '2:40 PM',
          isOwn: true
        }
      ],
      2: [
        // Sarah Williams (Student)
        {
          id: 5,
          sender: 'Sarah Williams',
          senderId: 2,
          text: "Dr. Chen, I completed the algebra assignment but I'm not sure if my answers are correct. Could you review them?",
          timestamp: '1:15 PM',
          isOwn: false
        },
        {
          id: 6,
          sender: 'You',
          senderId: 0,
          text: "Absolutely, Sarah! Please upload your work and I'll review it. I can see you've been making great progress in algebra.",
          timestamp: '1:20 PM',
          isOwn: true
        }
      ],
      3: [
        // Michael Brown (Student)
        {
          id: 7,
          sender: 'Michael Brown',
          senderId: 3,
          text: "Hi Dr. Chen, I won't be able to make it to our session tomorrow. Could we reschedule?",
          timestamp: '11:45 AM',
          isOwn: false
        },
        {
          id: 8,
          sender: 'You',
          senderId: 0,
          text: 'No problem, Michael! I have availability on Thursday at 3 PM or Friday at 2 PM. Which works better for you?',
          timestamp: '11:50 AM',
          isOwn: true
        }
      ],
      4: [
        // Emily Davis (Student)
        {
          id: 9,
          sender: 'Emily Davis',
          senderId: 4,
          text: 'Thank you so much for the extra help with trigonometry! I finally understand the unit circle.',
          timestamp: '10:30 AM',
          isOwn: false
        },
        {
          id: 10,
          sender: 'You',
          senderId: 0,
          text: "That's wonderful, Emily! I'm so proud of your progress. The unit circle is a fundamental concept that will help you throughout your math journey.",
          timestamp: '10:35 AM',
          isOwn: true
        }
      ]
    }
  );

  const [newMessage, setNewMessage] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const students: Student[] = [
    {
      id: 1,
      name: 'Alex Johnson',
      isOnline: true,
      lastSeen: 'now',
      grade: 'Grade 11',
      subject: 'Calculus',
      performance: 'Good',
      nextSession: 'Tomorrow 2:00 PM',
      recentActivity: 'Completed derivatives homework'
    },
    {
      id: 2,
      name: 'Sarah Williams',
      isOnline: false,
      lastSeen: '1 hour ago',
      grade: 'Grade 10',
      subject: 'Algebra',
      performance: 'Excellent',
      nextSession: 'Friday 3:30 PM',
      recentActivity: 'Submitted algebra assignment'
    },
    {
      id: 3,
      name: 'Michael Brown',
      isOnline: true,
      lastSeen: 'now',
      grade: 'Grade 12',
      subject: 'Pre-Calculus',
      performance: 'Average',
      nextSession: 'Rescheduling needed',
      recentActivity: 'Requested session reschedule'
    },
    {
      id: 4,
      name: 'Emily Davis',
      isOnline: false,
      lastSeen: '3 hours ago',
      grade: 'Grade 11',
      subject: 'Trigonometry',
      performance: 'Good',
      nextSession: 'Monday 1:00 PM',
      recentActivity: 'Mastered unit circle concepts'
    },
    {
      id: 5,
      name: 'David Kim',
      isOnline: false,
      lastSeen: '2 days ago',
      grade: 'Grade 10',
      subject: 'Geometry',
      performance: 'Needs Improvement',
      nextSession: 'Wednesday 4:00 PM',
      recentActivity: 'Struggling with proofs'
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedStudent) {
      const message: Message = {
        id: Date.now(),
        sender: 'You',
        senderId: 0,
        text: newMessage,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        }),
        isOwn: true
      };

      setConversations((prev) => ({
        ...prev,
        [selectedStudent.id]: [...(prev[selectedStudent.id] || []), message]
      }));
      setNewMessage('');
    }
  };

  const selectStudent = (student: Student) => {
    setSelectedStudent(student);
    // Initialize conversation if it doesn't exist
    if (!conversations[student.id]) {
      setConversations((prev) => ({
        ...prev,
        [student.id]: []
      }));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'Excellent':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Good':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Average':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Needs Improvement':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPerformanceIcon = (performance: string) => {
    switch (performance) {
      case 'Excellent':
        return <Star className="w-3 h-3 text-green-600" />;
      case 'Good':
        return <TrendingUp className="w-3 h-3 text-blue-600" />;
      case 'Average':
        return <Clock className="w-3 h-3 text-yellow-600" />;
      case 'Needs Improvement':
        return <AlertCircle className="w-3 h-3 text-red-600" />;
      default:
        return <BookOpen className="w-3 h-3 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/tutor">
              <Button variant="ghost" size="sm" className="hover:bg-white/50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Student Messages
              </h1>
              <p className="text-gray-600">
                Communicate with your students and track their progress
              </p>
            </div>
          </div>
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-150px)]">
          {/* Chat Area */}
          <div className="flex-1 bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col overflow-hidden order-2 lg:order-1">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {selectedStudent ? (
                    <>
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {selectedStudent.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <h2 className="font-semibold text-lg">
                          {selectedStudent.name}
                        </h2>
                        <p className="text-purple-100 text-sm">
                          {selectedStudent.isOnline
                            ? 'Online'
                            : `Last seen ${selectedStudent.lastSeen}`}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="font-semibold text-lg">?</span>
                      </div>
                      <div>
                        <h2 className="font-semibold text-lg">
                          Select a student
                        </h2>
                        <p className="text-purple-100 text-sm">
                          Choose a student to start messaging
                        </p>
                      </div>
                    </>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                  >
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 overflow-hidden">
              {selectedStudent && conversations[selectedStudent.id] ? (
                conversations[selectedStudent.id].map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.isOwn ? 'justify-end' : 'justify-start'
                    } animate-in slide-in-from-bottom-2 duration-300`}
                  >
                    <div
                      className={`max-w-xs sm:max-w-sm lg:max-w-md px-4 py-2 rounded-2xl transition-all duration-200 hover:scale-105 ${
                        msg.isOwn
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg hover:shadow-xl'
                          : 'bg-white text-gray-900 shadow-sm border hover:shadow-md hover:border-gray-300'
                      }`}
                    >
                      {!msg.isOwn && (
                        <p className="text-xs font-medium text-gray-600 mb-1">
                          {msg.sender}
                        </p>
                      )}
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      <p
                        className={`text-xs mt-1 ${
                          msg.isOwn ? 'text-purple-100' : 'text-gray-500'
                        }`}
                      >
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-gray-500">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-2xl">👨‍🏫</span>
                    </div>
                    <p className="text-lg font-medium mb-2">
                      No student selected
                    </p>
                    <p className="text-sm">
                      Choose a student from the sidebar to start messaging
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t">
              <div className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={
                      selectedStudent
                        ? 'Type your message...'
                        : 'Select a student to start messaging...'
                    }
                    disabled={!selectedStudent}
                    className="pr-12 border-2 border-gray-200 focus:border-purple-500 rounded-full disabled:bg-gray-100 disabled:cursor-not-allowed"
                  />
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || !selectedStudent}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-full p-3 shadow-lg disabled:opacity-50 transition-all duration-200 hover:scale-105 hover:shadow-xl"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Students Sidebar */}
          <div className="w-full lg:w-80 space-y-6 order-1 lg:order-2">
            {/* Search */}

            {/* Students List */}
            <Card className="shadow-lg border-0 flex flex-col h-[350px]">
              <CardHeader className="pb-3 flex-shrink-0">
                <CardTitle className="text-lg font-semibold text-gray-800">
                  My Students ({students.length})
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-1 overflow-y-auto flex-1 pr-2">
                {students.map((student) => (
                  <div
                    key={student.id}
                    className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all duration-200 group hover:shadow-md hover:scale-102 ${
                      selectedStudent?.id === student.id
                        ? 'bg-purple-100 border-2 border-purple-300'
                        : 'hover:bg-purple-50'
                    }`}
                    onClick={() => selectStudent(student)}
                  >
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {student.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      {student.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-gray-900 truncate">
                          {student.name}
                        </p>
                        <div className="flex items-center space-x-1">
                          {getPerformanceIcon(student.performance)}
                          <Badge
                            variant="outline"
                            className={`text-xs px-2 py-1 ${getPerformanceColor(
                              student.performance
                            )}`}
                          >
                            {student.performance}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">
                        {student.grade} • {student.subject}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {student.recentActivity}
                      </p>
                      {student.nextSession && (
                        <p className="text-xs text-purple-600 font-medium mt-1">
                          Next: {student.nextSession}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-800">
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Send Assignment Reminder
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="w-4 h-4 mr-2" />
                  Schedule Group Session
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Progress Reports
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
