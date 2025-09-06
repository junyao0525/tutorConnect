'use client';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/card';
import { Input } from '@/components/input';
import {
  ArrowLeft,
  MoreVertical,
  Phone,
  Search,
  Send,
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

interface Participant {
  id: number;
  name: string;
  role: 'Tutor' | 'Friend';
  avatar?: string;
  isOnline: boolean;
  lastSeen?: string;
}

export default function StudentMessages() {
  // Store conversations for each participant
  const [conversations, setConversations] = useState<Record<number, Message[]>>(
    {
      1: [
        // Alice Johnson (Tutor)
        {
          id: 1,
          sender: 'Alice',
          senderId: 1,
          text: 'Hi there! How can I help you with your studies today?',
          timestamp: '10:00 AM',
          isOwn: false
        },
        {
          id: 2,
          sender: 'You',
          senderId: 0,
          text: 'Hello! I need help with calculus. The derivatives are confusing me.',
          timestamp: '10:02 AM',
          isOwn: true
        },
        {
          id: 3,
          sender: 'Alice',
          senderId: 1,
          text: "No problem! Derivatives can be tricky at first. Let's start with the basics. Do you understand the concept of a limit?",
          timestamp: '10:05 AM',
          isOwn: false
        }
      ],
      2: [
        // John Smith (Friend)
        {
          id: 4,
          sender: 'John',
          senderId: 2,
          text: 'Hey! Want to study together for the physics exam tomorrow?',
          timestamp: '11:30 AM',
          isOwn: false
        },
        {
          id: 5,
          sender: 'You',
          senderId: 0,
          text: 'Sure! What time works for you?',
          timestamp: '11:32 AM',
          isOwn: true
        },
        {
          id: 6,
          sender: 'John',
          senderId: 2,
          text: 'How about 7 PM at the library?',
          timestamp: '11:35 AM',
          isOwn: false
        }
      ],
      3: [
        // Lisa Chen (Friend)
        {
          id: 7,
          sender: 'Lisa',
          senderId: 3,
          text: 'Hi! Are you free for a quick study session?',
          timestamp: '2:00 PM',
          isOwn: false
        }
      ],
      4: [
        // Dr. Martinez (Tutor)
        {
          id: 8,
          sender: 'Dr. Martinez',
          senderId: 4,
          text: 'Good morning! I saw your question about organic chemistry. Let me help you with that.',
          timestamp: '9:00 AM',
          isOwn: false
        }
      ]
    }
  );

  const [newMessage, setNewMessage] = useState('');
  const [selectedParticipant, setSelectedParticipant] =
    useState<Participant | null>(null);

  const participants: Participant[] = [
    {
      id: 1,
      name: 'Alice Johnson',
      role: 'Tutor',
      isOnline: true,
      lastSeen: 'now'
    },
    {
      id: 2,
      name: 'John Smith',
      role: 'Friend',
      isOnline: false,
      lastSeen: '2 hours ago'
    },
    {
      id: 3,
      name: 'Lisa Chen',
      role: 'Friend',
      isOnline: true,
      lastSeen: 'now'
    },
    {
      id: 4,
      name: 'Dr. Martinez',
      role: 'Tutor',
      isOnline: false,
      lastSeen: '1 day ago'
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedParticipant) {
      const message: Message = {
        id: Date.now(), // Use timestamp for unique ID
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
        [selectedParticipant.id]: [
          ...(prev[selectedParticipant.id] || []),
          message
        ]
      }));
      setNewMessage('');
    }
  };

  const selectParticipant = (participant: Participant) => {
    setSelectedParticipant(participant);
    // Initialize conversation if it doesn't exist
    if (!conversations[participant.id]) {
      setConversations((prev) => ({
        ...prev,
        [participant.id]: []
      }));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/student">
              <Button variant="ghost" size="sm" className="hover:bg-white/50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Messages
              </h1>
              <p className="text-gray-600">
                Stay connected with tutors and friends
              </p>
            </div>
          </div>
          <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Contact
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-120px)]">
          {/* Chat Area */}
          <div className="flex-1 bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col overflow-hidden order-2 lg:order-1">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {selectedParticipant ? (
                    <>
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                          selectedParticipant.role === 'Tutor'
                            ? 'bg-gradient-to-br from-blue-500 to-indigo-600'
                            : 'bg-gradient-to-br from-green-500 to-emerald-600'
                        }`}
                      >
                        {selectedParticipant.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <h2 className="font-semibold text-lg">
                          {selectedParticipant.name}
                        </h2>
                        <p className="text-blue-100 text-sm">
                          {selectedParticipant.isOnline
                            ? 'Online'
                            : `Last seen ${selectedParticipant.lastSeen}`}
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
                          Select a conversation
                        </h2>
                        <p className="text-blue-100 text-sm">
                          Choose a tutor or friend to start chatting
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
            <div className="flex-1 p-4 space-y-4 bg-gray-50 overflow-hidden">
              {selectedParticipant && conversations[selectedParticipant.id] ? (
                conversations[selectedParticipant.id].map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.isOwn ? 'justify-end' : 'justify-start'
                    } animate-in slide-in-from-bottom-2 duration-300`}
                  >
                    <div
                      className={`max-w-xs sm:max-w-sm lg:max-w-md px-4 py-2 rounded-2xl transition-all duration-200 hover:scale-105 ${
                        msg.isOwn
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg hover:shadow-xl'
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
                          msg.isOwn ? 'text-blue-100' : 'text-gray-500'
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
                      <span className="text-2xl">💬</span>
                    </div>
                    <p className="text-lg font-medium mb-2">
                      No conversation selected
                    </p>
                    <p className="text-sm">
                      Choose a tutor or friend from the sidebar to start
                      chatting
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
                      selectedParticipant
                        ? 'Type your message...'
                        : 'Select a conversation to start messaging...'
                    }
                    disabled={!selectedParticipant}
                    className="pr-12 border-2 border-gray-200 focus:border-blue-500 rounded-full disabled:bg-gray-100 disabled:cursor-not-allowed"
                  />
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || !selectedParticipant}
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-full p-3 shadow-lg disabled:opacity-50 transition-all duration-200 hover:scale-105 hover:shadow-xl"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Participants Sidebar */}
          <div className="w-full lg:w-80 space-y-6 order-1 lg:order-2">
            {/* Search */}
            <Card className="shadow-lg border-0">
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search contacts..."
                    className="pl-10 border-2 border-gray-200 focus:border-blue-500 rounded-full"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tutors */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-800">
                  Tutors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {participants
                  .filter((p) => p.role === 'Tutor')
                  .map((p) => (
                    <div
                      key={p.id}
                      className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all duration-200 group hover:shadow-md hover:scale-102 ${
                        selectedParticipant?.id === p.id
                          ? 'bg-blue-100 border-2 border-blue-300'
                          : 'hover:bg-blue-50'
                      }`}
                      onClick={() => selectParticipant(p)}
                    >
                      <div className="relative">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {p.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        {p.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {p.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {p.isOnline ? 'Online' : `Last seen ${p.lastSeen}`}
                        </p>
                      </div>
                      <Badge
                        variant={p.role === 'Tutor' ? 'default' : 'secondary'}
                        className="bg-blue-100 text-blue-800"
                      >
                        {p.role}
                      </Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>

            {/* Friends */}
            <Card className="shadow-lg border-0">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-800">
                  Friends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {participants
                  .filter((p) => p.role === 'Friend')
                  .map((p) => (
                    <div
                      key={p.id}
                      className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all duration-200 group hover:shadow-md hover:scale-102 ${
                        selectedParticipant?.id === p.id
                          ? 'bg-green-100 border-2 border-green-300'
                          : 'hover:bg-green-50'
                      }`}
                      onClick={() => selectParticipant(p)}
                    >
                      <div className="relative">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {p.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        {p.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {p.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {p.isOnline ? 'Online' : `Last seen ${p.lastSeen}`}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-green-100 text-green-800"
                      >
                        {p.role}
                      </Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
