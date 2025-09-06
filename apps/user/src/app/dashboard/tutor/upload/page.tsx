'use client';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/card';
import { Input } from '@/components/input';
import {
  ArrowLeft,
  BookOpen,
  Bot,
  CheckCircle,
  Edit,
  Eye,
  FileText,
  Grid,
  Image,
  Lightbulb,
  List,
  Music,
  Search,
  Send,
  Share2,
  Sparkles,
  Target,
  Trash2,
  Upload,
  Video
} from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
}

interface GeneratedContent {
  id: string;
  type: 'summary' | 'quiz' | 'flashcards' | 'post';
  title: string;
  content: any;
  createdAt: Date;
  status: 'generating' | 'completed' | 'error';
  category: string;
  tags: string[];
}

interface ChatMessage {
  id: string;
  text: string;
  isAI: boolean;
  timestamp: Date;
  type?: 'suggestion' | 'question' | 'response';
}

export default function TutorUpload() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent[]>(
    []
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newChatMessage, setNewChatMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('knowledge-base');
  const [dragOver, setDragOver] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sample generated content with categories and tags
  const sampleContent: GeneratedContent[] = [
    {
      id: '1',
      type: 'summary',
      title: 'Calculus Derivatives - Key Concepts',
      content: {
        mainPoints: [
          'The derivative represents the rate of change of a function',
          'Power rule: d/dx[x^n] = nx^(n-1)',
          "Product rule: d/dx[fg] = f'g + fg'",
          "Chain rule: d/dx[f(g(x))] = f'(g(x)) * g'(x)",
          "Quotient rule: d/dx[f/g] = (f'g - fg')/g²"
        ],
        applications: [
          'Finding tangent lines and slopes',
          'Optimization problems',
          'Related rates problems'
        ]
      },
      createdAt: new Date(),
      status: 'completed',
      category: 'Mathematics',
      tags: ['calculus', 'derivatives', 'mathematics', 'advanced']
    },
    {
      id: '2',
      type: 'quiz',
      title: 'Derivatives Practice Quiz',
      content: {
        questions: [
          {
            question: 'What is the derivative of x³?',
            options: ['3x²', 'x²', '3x', 'x³'],
            correct: 0,
            explanation: 'Using the power rule: d/dx[x³] = 3x²'
          },
          {
            question: 'Find the derivative of sin(x)cos(x)',
            options: [
              'cos²(x) - sin²(x)',
              'sin²(x) - cos²(x)',
              '2sin(x)cos(x)',
              '0'
            ],
            correct: 0,
            explanation: 'Using the product rule and trigonometric identities'
          }
        ]
      },
      createdAt: new Date(),
      status: 'completed',
      category: 'Mathematics',
      tags: ['calculus', 'quiz', 'practice', 'derivatives']
    },
    {
      id: '3',
      type: 'flashcards',
      title: 'Calculus Terms Flashcards',
      content: {
        cards: [
          {
            front: 'What is a derivative?',
            back: 'The rate of change of a function at any point'
          },
          {
            front: 'Power Rule',
            back: 'd/dx[x^n] = nx^(n-1)'
          },
          {
            front: 'Chain Rule',
            back: "d/dx[f(g(x))] = f'(g(x)) * g'(x)"
          }
        ]
      },
      createdAt: new Date(),
      status: 'completed',
      category: 'Mathematics',
      tags: ['calculus', 'flashcards', 'memorization', 'terms']
    }
  ];

  // Sample chat messages
  const sampleChatMessages: ChatMessage[] = [
    {
      id: '1',
      text: "Hi! I'm your AI Knowledge Assistant. I can help you create educational content, analyze your materials, and suggest improvements. What would you like to work on today?",
      isAI: true,
      timestamp: new Date(),
      type: 'suggestion'
    },
    {
      id: '2',
      text: 'Based on your uploaded calculus materials, I can help you create: 📚 Summary notes, 🎯 Practice quizzes, 💡 Study flashcards, or 📱 Social posts. Which would you like to start with?',
      isAI: true,
      timestamp: new Date(),
      type: 'suggestion'
    }
  ];

  const handleFileUpload = (files: FileList) => {
    Array.from(files).forEach((file) => {
      const fileId = Math.random().toString(36).substr(2, 9);
      const newFile: UploadedFile = {
        id: fileId,
        name: file.name,
        type: file.type,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        status: 'uploading',
        progress: 0
      };

      setUploadedFiles((prev) => [...prev, newFile]);

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.id === fileId
              ? { ...f, progress: Math.min(f.progress + 10, 100) }
              : f
          )
        );
      }, 200);

      setTimeout(() => {
        clearInterval(interval);
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, status: 'completed', progress: 100 } : f
          )
        );
      }, 2000);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const generateContent = (
    type: 'summary' | 'quiz' | 'flashcards' | 'post'
  ) => {
    setIsGenerating(true);
    const contentId = Math.random().toString(36).substr(2, 9);

    const newContent: GeneratedContent = {
      id: contentId,
      type,
      title: `${
        type.charAt(0).toUpperCase() + type.slice(1)
      } - Generated Content`,
      content: {},
      createdAt: new Date(),
      status: 'generating',
      category: 'General',
      tags: [type]
    };

    setGeneratedContent((prev) => [...prev, newContent]);

    // Simulate AI generation
    setTimeout(() => {
      setGeneratedContent((prev) =>
        prev.map((c) =>
          c.id === contentId
            ? { ...c, status: 'completed', content: sampleContent[0].content }
            : c
        )
      );
      setIsGenerating(false);
    }, 3000);
  };

  const handleChatMessage = () => {
    if (newChatMessage.trim()) {
      const userMessage: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        text: newChatMessage,
        isAI: false,
        timestamp: new Date(),
        type: 'question'
      };

      setChatMessages((prev) => [...prev, userMessage]);
      setNewChatMessage('');

      // Simulate AI response
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: Math.random().toString(36).substr(2, 9),
          text: generateAIResponse(newChatMessage),
          isAI: true,
          timestamp: new Date(),
          type: 'response'
        };
        setChatMessages((prev) => [...prev, aiResponse]);
      }, 1500);
    }
  };

  const generateAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    if (message.includes('summary') || message.includes('notes')) {
      return 'I can help you create summary notes! Based on your uploaded materials, I can extract key concepts and create structured summaries. Would you like me to analyze your calculus documents and generate summary notes?';
    }

    if (message.includes('quiz') || message.includes('questions')) {
      return 'Great choice! I can create interactive quizzes with multiple choice questions, explanations, and difficulty levels. What topic would you like the quiz to focus on?';
    }

    if (message.includes('flashcards') || message.includes('cards')) {
      return 'Flashcards are excellent for memorization! I can create them for formulas, definitions, or concepts. Should I focus on calculus terms, physics formulas, or another subject?';
    }

    if (message.includes('upload') || message.includes('file')) {
      return "You can upload documents, images, videos, or audio files using the drag & drop area. I'll analyze the content and suggest the best type of educational material to create from it.";
    }

    return "I'm here to help you create amazing educational content! I can assist with summaries, quizzes, flashcards, and social posts. What would you like to work on?";
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/'))
      return <Image className="w-5 h-5 text-green-600" />;
    if (type.startsWith('video/'))
      return <Video className="w-5 h-5 text-red-600" />;
    if (type.startsWith('audio/'))
      return <Music className="w-5 h-5 text-purple-600" />;
    return <FileText className="w-5 h-5 text-blue-600" />;
  };

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'summary':
        return <BookOpen className="w-5 h-5 text-blue-600" />;
      case 'quiz':
        return <Target className="w-5 h-5 text-green-600" />;
      case 'flashcards':
        return <Lightbulb className="w-5 h-5 text-yellow-600" />;
      case 'post':
        return <Share2 className="w-5 h-5 text-purple-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'generating':
        return 'text-blue-600 bg-blue-100';
      case 'error':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100">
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
                Knowledge Base
              </h1>
              <p className="text-gray-600">
                Upload materials, chat with AI, and manage your educational
                content
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="bg-purple-100 text-purple-800">
              <Sparkles className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - AI Chat & Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* AI Chat Assistant */}
            <Card className="shadow-xl border-0 h-[500px] flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Bot className="w-5 h-5 text-purple-600" />
                  <span>AI Knowledge Assistant</span>
                </CardTitle>
                <CardDescription>
                  Chat with AI to create and manage your content
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
                  {sampleChatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.isAI ? 'justify-start' : 'justify-end'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
                          message.isAI
                            ? 'bg-purple-100 text-purple-900'
                            : 'bg-blue-500 text-white'
                        }`}
                      >
                        <p>{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.isAI ? 'text-purple-600' : 'text-blue-100'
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
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.isAI ? 'justify-start' : 'justify-end'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
                          message.isAI
                            ? 'bg-purple-100 text-purple-900'
                            : 'bg-blue-500 text-white'
                        }`}
                      >
                        <p>{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.isAI ? 'text-purple-600' : 'text-blue-100'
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
                </div>

                {/* Chat Input */}
                <div className="flex items-center space-x-2">
                  <Input
                    value={newChatMessage}
                    onChange={(e) => setNewChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleChatMessage()}
                    placeholder="Ask AI anything..."
                    className="flex-1 text-sm"
                  />
                  <Button
                    onClick={handleChatMessage}
                    disabled={!newChatMessage.trim()}
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-xl border-0">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={() => generateContent('summary')}
                  disabled={isGenerating}
                  className="w-full justify-start bg-blue-600 hover:bg-blue-700"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Generate Summary
                </Button>
                <Button
                  onClick={() => generateContent('quiz')}
                  disabled={isGenerating}
                  className="w-full justify-start bg-green-600 hover:bg-green-700"
                >
                  <Target className="w-4 h-4 mr-2" />
                  Create Quiz
                </Button>
                <Button
                  onClick={() => generateContent('flashcards')}
                  disabled={isGenerating}
                  className="w-full justify-start bg-yellow-600 hover:bg-yellow-700"
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Make Flashcards
                </Button>
                <Button
                  onClick={() => generateContent('post')}
                  disabled={isGenerating}
                  className="w-full justify-start bg-purple-600 hover:bg-purple-700"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Create Post
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Area */}
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  Upload Learning Materials
                </CardTitle>
                <CardDescription>
                  Drag & drop files to add them to your knowledge base
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                    dragOver
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-300 hover:border-purple-400'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Drag and drop files here, or click to browse
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Supports PDF, DOC, PPT, images, videos, and audio files
                  </p>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Choose Files
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) =>
                      e.target.files && handleFileUpload(e.target.files)
                    }
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif,.mp4,.avi,.mp3,.wav"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Search and Filter */}
            <Card className="shadow-xl border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">
                    Knowledge Base Content
                  </h3>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search your knowledge base..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="all">All Categories</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Science">Science</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Content Display */}
            <div className="space-y-4">
              {/* Uploaded Files */}
              {uploadedFiles.length > 0 && (
                <Card className="shadow-xl border-0">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold">
                      Uploaded Files ({uploadedFiles.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {uploadedFiles.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                        >
                          <div className="flex items-center space-x-3">
                            {getFileIcon(file.type)}
                            <div>
                              <p className="font-medium text-gray-900 text-sm">
                                {file.name}
                              </p>
                              <p className="text-xs text-gray-600">
                                {file.size}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {file.status === 'uploading' && (
                              <div className="w-16 bg-gray-200 rounded-full h-1">
                                <div
                                  className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                                  style={{ width: `${file.progress}%` }}
                                ></div>
                              </div>
                            )}
                            {file.status === 'completed' && (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            )}
                            <Button variant="ghost" size="sm">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Generated Content */}
              <Card className="shadow-xl border-0">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">
                    Generated Content ({sampleContent.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {sampleContent.map((content) => (
                        <Card
                          key={content.id}
                          className="border hover:shadow-lg transition-shadow"
                        >
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                {getContentIcon(content.type)}
                                <div>
                                  <CardTitle className="text-base">
                                    {content.title}
                                  </CardTitle>
                                  <CardDescription className="text-xs">
                                    {content.category} •{' '}
                                    {content.createdAt.toLocaleDateString()}
                                  </CardDescription>
                                </div>
                              </div>
                              <Badge className={getStatusColor(content.status)}>
                                {content.status === 'completed'
                                  ? 'Ready'
                                  : 'Generating'}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <div className="flex flex-wrap gap-1 mb-3">
                              {content.tags.slice(0, 3).map((tag, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1"
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                View
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1"
                              >
                                <Edit className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              <Button variant="outline" size="sm">
                                <Share2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {sampleContent.map((content) => (
                        <div
                          key={content.id}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                        >
                          <div className="flex items-center space-x-4">
                            {getContentIcon(content.type)}
                            <div>
                              <h4 className="font-medium text-gray-900">
                                {content.title}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {content.category} •{' '}
                                {content.createdAt.toLocaleDateString()}
                              </p>
                              <div className="flex gap-1 mt-1">
                                {content.tags.slice(0, 3).map((tag, index) => (
                                  <Badge
                                    key={index}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={getStatusColor(content.status)}>
                              {content.status === 'completed'
                                ? 'Ready'
                                : 'Generating'}
                            </Badge>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            <Button variant="outline" size="sm">
                              <Share2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
