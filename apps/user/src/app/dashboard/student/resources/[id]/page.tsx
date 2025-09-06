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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import {
  ArrowLeft,
  BookOpen,
  Download,
  Eye,
  FileText,
  Heart,
  MessageCircle,
  Play,
  Share2,
  Star,
  Tag,
  ThumbsUp,
  User
} from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';

interface Resource {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  type: string;
  subject: string;
  uploader: string;
  uploadDate: string;
  downloads: number;
  views: number;
  rating: number;
  reviews: number;
  size: string;
  duration?: string;
  thumbnail: string;
  contentUrl: string;
  tags: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export default function ViewResource({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const [resourceId, setResourceId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Handle async params
  React.useEffect(() => {
    params.then(({ id }) => {
      setResourceId(id);
      setIsLoading(false);
    });
  }, [params]);

  // Mock data - in real app, fetch based on resourceId
  const resource: Resource = {
    id: parseInt(resourceId),
    title: 'Calculus Practice Problems',
    description:
      'Comprehensive set of practice problems covering derivatives and integrals',
    longDescription: `This comprehensive resource provides students with a thorough collection of calculus practice problems designed to reinforce key concepts in differential and integral calculus. The problems are carefully curated and progress from basic to advanced levels, making it suitable for students at various stages of their calculus journey.

The resource includes:
- Over 200 practice problems covering derivatives, integrals, and applications
- Step-by-step solutions with detailed explanations
- Visual diagrams and graphs to aid understanding
- Practice tests for self-assessment
- Tips and tricks for problem-solving strategies

Each problem is designed to build upon previous concepts, ensuring a solid foundation in calculus principles. The resource is particularly useful for exam preparation and homework assignments.`,
    type: 'PDF',
    subject: 'Mathematics',
    uploader: 'Dr. Sarah Chen',
    uploadDate: '2024-01-10',
    downloads: 324,
    views: 1247,
    rating: 4.8,
    reviews: 45,
    size: '2.4 MB',
    thumbnail:
      'https://images.pexels.com/photos/6256065/pexels-photo-6256065.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    contentUrl: '/api/resources/calculus-practice.pdf',
    tags: [
      'Calculus',
      'Derivatives',
      'Integrals',
      'Practice Problems',
      'Mathematics'
    ],
    difficulty: 'Intermediate'
  };

  const reviews: Review[] = [
    {
      id: 1,
      user: 'Alex Johnson',
      rating: 5,
      comment:
        'Excellent resource! The problems are well-structured and the solutions are very clear. Really helped me prepare for my calculus exam.',
      date: '2024-01-12',
      helpful: 23
    },
    {
      id: 2,
      user: 'Maria Garcia',
      rating: 4,
      comment:
        'Great collection of problems. Some of the advanced ones are quite challenging, which is perfect for practice.',
      date: '2024-01-11',
      helpful: 18
    },
    {
      id: 3,
      user: 'David Kim',
      rating: 5,
      comment:
        'The step-by-step solutions are incredibly helpful. This resource made calculus much more understandable for me.',
      date: '2024-01-10',
      helpful: 31
    }
  ];

  const relatedResources = [
    {
      id: 2,
      title: 'Calculus Formula Sheet',
      type: 'PDF',
      subject: 'Mathematics',
      rating: 4.6,
      downloads: 187,
      thumbnail:
        'https://images.pexels.com/photos/8923570/pexels-photo-8923570.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Differential Equations Guide',
      type: 'PDF',
      subject: 'Mathematics',
      rating: 4.7,
      downloads: 156,
      thumbnail:
        'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'Video':
        return <Play className="w-5 h-5 text-red-600" />;
      case 'PDF':
        return <FileText className="w-5 h-5 text-red-600" />;
      case 'Document':
        return <BookOpen className="w-5 h-5 text-blue-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/student/resources">
              <Button variant="ghost" size="sm" className="hover:bg-white/50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Resources
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Resource Details
              </h1>
              <p className="text-gray-600">
                View and interact with learning materials
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLiked(!isLiked)}
              className={isLiked ? 'text-red-600 border-red-600' : ''}
            >
              <Heart
                className={`w-4 h-4 mr-2 ${isLiked ? 'fill-current' : ''}`}
              />
              {isLiked ? 'Liked' : 'Like'}
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6 w-full">
            {/* Resource Header */}
            <Card className="shadow-xl border-0">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={resource.thumbnail}
                    alt={resource.title}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <Badge className="bg-white/90 text-gray-800">
                      {resource.type}
                    </Badge>
                    <Badge className={getDifficultyColor(resource.difficulty)}>
                      {resource.difficulty}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="flex items-center space-x-1 bg-white/90 rounded-lg px-3 py-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{resource.rating}</span>
                      <span className="text-sm text-gray-600">
                        ({resource.reviews})
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Resource Info */}
            <Card className="shadow-xl border-0">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">
                      {resource.title}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {resource.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {resource.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="bg-blue-50 text-blue-700 border-blue-200"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Download className="w-4 h-4 text-blue-600 mr-1" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {resource.downloads}
                    </p>
                    <p className="text-xs text-gray-600">Downloads</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Eye className="w-4 h-4 text-green-600 mr-1" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {resource.views}
                    </p>
                    <p className="text-xs text-gray-600">Views</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Star className="w-4 h-4 text-yellow-600 mr-1" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {resource.rating}
                    </p>
                    <p className="text-xs text-gray-600">Rating</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <MessageCircle className="w-4 h-4 text-purple-600 mr-1" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {resource.reviews}
                    </p>
                    <p className="text-xs text-gray-600">Reviews</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-4 border-t">
                  <Button className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
                    {resource.type === 'Video' ? (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        {isPlaying ? 'Pause' : 'Play Video'}
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </>
                    )}
                  </Button>
                  <Button variant="outline" className="px-6">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Tabs Content */}
            <Card className="shadow-xl border-0">
              <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="reviews">
                    Reviews ({resource.reviews})
                  </TabsTrigger>
                  <TabsTrigger value="details">Details</TabsTrigger>
                </TabsList>

                <TabsContent value="description" className="p-6">
                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {resource.longDescription}
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="reviews" className="p-6 space-y-4">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="border-b pb-4 last:border-b-0"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {review.user}
                            </p>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${
                                    i < review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {review.date}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-3">{review.comment}</p>
                      <div className="flex items-center space-x-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-gray-600"
                        >
                          <ThumbsUp className="w-3 h-3 mr-1" />
                          Helpful ({review.helpful})
                        </Button>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="details" className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">
                        Resource Information
                      </h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Type:</span>
                          <span className="font-medium">{resource.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Subject:</span>
                          <span className="font-medium">
                            {resource.subject}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Size:</span>
                          <span className="font-medium">{resource.size}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Difficulty:</span>
                          <Badge
                            className={getDifficultyColor(resource.difficulty)}
                          >
                            {resource.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">
                        Upload Information
                      </h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Uploaded by:</span>
                          <span className="font-medium">
                            {resource.uploader}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Upload date:</span>
                          <span className="font-medium">
                            {resource.uploadDate}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Last updated:</span>
                          <span className="font-medium">2024-01-15</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
