'use client';

import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { useAIAssistant } from '@/contexts/ai-assistant-context';
import {
  Bell,
  Bot,
  Maximize2,
  MessageCircle,
  Minimize2,
  Send,
  Sparkles,
  Target,
  User,
  X
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Message {
  id: number;
  text: string;
  isAI: boolean;
  timestamp: Date;
  type?: 'welcome' | 'recommendation' | 'normal';
}

export default function AIAssistantChat() {
  const { isOpen, setIsOpen, userRole, userName, hasNewMessages } =
    useAIAssistant();
  const [isMinimized, setIsMinimized] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `Hi ${userName}! I'm your AI study assistant. I can help you with:`,
      isAI: true,
      timestamp: new Date(),
      type: 'welcome'
    },
    {
      id: 2,
      text:
        userRole === 'student'
          ? '• Personalized study recommendations\n• Subject-specific guidance\n• Progress tracking insights\n• Optimal tutor matching'
          : '• Student performance analysis\n• Curriculum suggestions\n• Teaching resource recommendations\n• Progress monitoring tools',
      isAI: true,
      timestamp: new Date(),
      type: 'welcome'
    },
    {
      id: 3,
      text:
        userRole === 'student'
          ? 'Based on your recent math performance, I recommend focusing on calculus derivatives. Would you like me to find a specialized calculus tutor for you?'
          : 'I notice your student Alex has been struggling with calculus. Would you like me to suggest some additional practice resources or adjust the learning path?',
      isAI: true,
      timestamp: new Date(),
      type: 'recommendation'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const userMessage: Message = {
        id: Date.now(),
        text: newMessage,
        isAI: false,
        timestamp: new Date(),
        type: 'normal'
      };

      setMessages((prev) => [...prev, userMessage]);
      setNewMessage('');

      // Simulate AI typing
      setIsTyping(true);

      // Simulate AI response after a delay
      setTimeout(() => {
        const aiResponse: Message = {
          id: Date.now() + 1,
          text: generateAIResponse(newMessage, userRole),
          isAI: true,
          timestamp: new Date(),
          type: 'normal'
        };
        setMessages((prev) => [...prev, aiResponse]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const generateAIResponse = (userMessage: string, role: string): string => {
    const message = userMessage.toLowerCase();

    if (message.includes('help') || message.includes('assist')) {
      return role === 'student'
        ? "I'd be happy to help! I can assist with study planning, finding resources, connecting you with tutors, or tracking your progress. What specific area would you like support with?"
        : "I'm here to support your teaching! I can help analyze student performance, suggest teaching resources, recommend curriculum adjustments, or provide insights on student progress. What would you like assistance with?";
    }

    if (
      message.includes('math') ||
      message.includes('calculus') ||
      message.includes('algebra')
    ) {
      return role === 'student'
        ? 'Great choice! For mathematics, I recommend starting with the fundamentals and building up. Would you like me to suggest some practice problems or connect you with a specialized math tutor?'
        : 'Mathematics is a foundational subject! I can help you identify which students might need additional support and suggest targeted resources for different skill levels.';
    }

    if (message.includes('tutor') || message.includes('teacher')) {
      return role === 'student'
        ? 'I can help you find the perfect tutor! Based on your learning style and goals, I can match you with tutors who specialize in your areas of interest. Would you like me to search for available tutors?'
        : "As an educator, I can help you optimize your teaching approach! I can analyze your students' learning patterns and suggest personalized teaching strategies.";
    }

    if (message.includes('progress') || message.includes('performance')) {
      return role === 'student'
        ? "I can track your learning progress across different subjects! I'll analyze your performance patterns and suggest areas for improvement. Would you like me to show your current progress dashboard?"
        : "I can provide detailed insights into your students' progress! I'll analyze performance data and highlight students who might need additional attention or advanced challenges.";
    }

    if (message.includes('resources') || message.includes('materials')) {
      return role === 'student'
        ? 'I have access to a vast library of study materials! I can recommend resources tailored to your learning style and current level. What subject or topic are you interested in?'
        : "I can suggest teaching resources and materials to enhance your lessons! I'll recommend resources based on your students' needs and learning objectives.";
    }

    return role === 'student'
      ? "That's an interesting question! I'm here to support your learning journey. Could you provide more details so I can give you the most helpful response?"
      : "I'm designed to support your teaching goals! Could you share more specifics about what you're looking for so I can provide the best assistance?";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageIcon = (message: Message) => {
    if (message.isAI) {
      switch (message.type) {
        case 'welcome':
          return <Sparkles className="w-5 h-5 text-purple-600" />;
        case 'recommendation':
          return <Target className="w-5 h-5 text-blue-600" />;
        default:
          return <Bot className="w-5 h-5 text-purple-600" />;
      }
    }
    return <User className="w-5 h-5 text-blue-600" />;
  };

  const getMessageStyle = (message: Message) => {
    if (message.isAI) {
      switch (message.type) {
        case 'welcome':
          return 'bg-purple-100 text-purple-900 border-purple-200';
        case 'recommendation':
          return 'bg-blue-50 text-blue-900 border-l-4 border-blue-500';
        default:
          return 'bg-white text-gray-900 border border-gray-200';
      }
    }
    return 'bg-blue-500 text-white';
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
          <div className="relative">
            <Button
              onClick={() => setIsOpen(true)}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </Button>
            {hasNewMessages && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                <Bell className="w-2 h-2 text-white" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 transition-all duration-300 ${
            isMinimized
              ? 'w-72 sm:w-80 h-16'
              : 'w-[calc(100vw-2rem)] sm:w-96 h-[calc(100vh-8rem)] sm:h-[600px]'
          }`}
        >
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">AI Study Assistant</h3>
                  <p className="text-purple-100 text-xs">
                    {userRole === 'student'
                      ? 'Student Support'
                      : 'Teaching Assistant'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-white hover:bg-white/20"
                >
                  {isMinimized ? (
                    <Maximize2 className="w-4 h-4" />
                  ) : (
                    <Minimize2 className="w-4 h-4" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div
                className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
                style={{ height: 'calc(100% - 140px)' }}
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isAI ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] sm:max-w-xs lg:max-w-sm px-4 py-2 rounded-2xl ${getMessageStyle(
                        message
                      )}`}
                    >
                      {message.isAI && (
                        <div className="flex items-center space-x-2 mb-2">
                          {getMessageIcon(message)}
                          <span className="text-xs font-medium">
                            {message.type === 'welcome'
                              ? 'Welcome'
                              : message.type === 'recommendation'
                              ? 'Recommendation'
                              : 'AI Assistant'}
                          </span>
                        </div>
                      )}
                      <p className="text-sm leading-relaxed whitespace-pre-line">
                        {message.text}
                      </p>
                      <p
                        className={`text-xs mt-2 ${
                          message.isAI ? 'text-gray-500' : 'text-blue-100'
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-200 rounded-2xl px-4 py-2">
                      <div className="flex items-center space-x-2">
                        <Bot className="w-4 h-4 text-purple-600" />
                        <span className="text-xs font-medium text-gray-600">
                          AI Assistant
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 mt-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0.1s' }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 bg-white border-t">
                <div className="flex items-center space-x-3">
                  <div className="flex-1 relative">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask me anything about your studies..."
                      className="pr-12 border-2 border-gray-200 focus:border-purple-500 rounded-full"
                    />
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-full p-3 shadow-lg disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
