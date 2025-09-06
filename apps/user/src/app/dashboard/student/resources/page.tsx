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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Download,
  Eye,
  FileText,
  Play,
  Search,
  Star,
  Users
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function StudentResources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const resources = [
    {
      id: 1,
      title: 'Calculus Practice Problems',
      description:
        'Comprehensive set of practice problems covering derivatives and integrals',
      type: 'PDF',
      subject: 'Mathematics',
      uploader: 'Dr. Sarah Chen',
      uploadDate: '2024-01-10',
      downloads: 324,
      rating: 4.8,
      reviews: 45,
      size: '2.4 MB',
      thumbnail:
        'https://images.pexels.com/photos/6256065/pexels-photo-6256065.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Physics Formula Sheet',
      description:
        'Essential formulas for mechanics, thermodynamics, and electromagnetism',
      type: 'PDF',
      subject: 'Physics',
      uploader: 'Prof. Michael Johnson',
      uploadDate: '2024-01-12',
      downloads: 187,
      rating: 4.6,
      reviews: 28,
      size: '1.8 MB',
      thumbnail:
        'https://images.pexels.com/photos/8923570/pexels-photo-8923570.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Python Programming Tutorial',
      description:
        "Complete beginner's guide to Python programming with examples",
      type: 'Video',
      subject: 'Computer Science',
      uploader: 'Emma Rodriguez',
      uploadDate: '2024-01-08',
      views: 892,
      rating: 4.9,
      reviews: 67,
      duration: '45 min',
      thumbnail:
        'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Chemistry Lab Procedures',
      description:
        'Safety protocols and procedures for common chemistry experiments',
      type: 'Document',
      subject: 'Chemistry',
      uploader: 'Dr. James Wilson',
      uploadDate: '2024-01-14',
      downloads: 156,
      rating: 4.7,
      reviews: 23,
      size: '856 KB',
      thumbnail:
        'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 5,
      title: 'English Literature Analysis Guide',
      description: 'Framework for analyzing literary works and writing essays',
      type: 'PDF',
      subject: 'English',
      uploader: 'Prof. Lisa Davis',
      uploadDate: '2024-01-11',
      downloads: 267,
      rating: 4.5,
      reviews: 34,
      size: '3.2 MB',
      thumbnail:
        'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  const myDownloads = [
    {
      id: 1,
      title: 'Calculus Practice Problems',
      subject: 'Mathematics',
      downloadedDate: '2024-01-15',
      type: 'PDF'
    },
    {
      id: 3,
      title: 'Python Programming Tutorial',
      subject: 'Computer Science',
      downloadedDate: '2024-01-14',
      type: 'Video'
    }
  ];

  const subjects = [
    'Mathematics',
    'Physics',
    'Computer Science',
    'Chemistry',
    'Biology',
    'English',
    'History'
  ];
  const resourceTypes = ['PDF', 'Video', 'Document', 'Interactive', 'Audio'];

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject =
      selectedSubject === 'all' || resource.subject === selectedSubject;
    const matchesType =
      selectedType === 'all' || resource.type === selectedType;

    return matchesSearch && matchesSubject && matchesType;
  });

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
              <h1 className="text-3xl font-bold text-gray-900">
                Study Resources
              </h1>
              <p className="text-gray-600">
                Access curated learning materials and resources
              </p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="browse">Browse Resources</TabsTrigger>
            <TabsTrigger value="downloads">My Downloads</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Search resources..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <Select
                    value={selectedSubject}
                    onValueChange={setSelectedSubject}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subjects</SelectItem>
                      {subjects.map((subject) => (
                        <SelectItem key={subject} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {resourceTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Resources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <Card
                  key={resource.id}
                  className="overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={resource.thumbnail}
                      alt={resource.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge
                        variant="secondary"
                        className="bg-white/90 text-gray-800"
                      >
                        {resource.type}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center space-x-1 bg-white/90 rounded px-2 py-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-semibold">
                          {resource.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-1">
                          {resource.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 mt-1">
                          {resource.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{resource.subject}</span>
                        <span>by {resource.uploader}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center space-x-4">
                          {resource.type === 'Video' ? (
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{resource.duration}</span>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-1">
                              <Download className="w-3 h-3" />
                              <span>{resource.downloads || 0} downloads</span>
                            </div>
                          )}
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{resource.reviews} reviews</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          className="flex-1 bg-blue-600 hover:bg-blue-700"
                          size="sm"
                        >
                          {resource.type === 'Video' ? (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Watch
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </>
                          )}
                        </Button>
                        <Link
                          href={`/dashboard/student/resources/${resource.id}`}
                        >
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="downloads" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Downloads</CardTitle>
                <CardDescription>
                  Resources you've downloaded for offline access
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myDownloads.map((download) => (
                    <div
                      key={download.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          {getResourceIcon(download.type)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {download.title}
                          </p>
                          <p className="text-sm text-gray-600">
                            {download.subject}
                          </p>
                          <p className="text-xs text-gray-500">
                            Downloaded on {download.downloadedDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{download.type}</Badge>
                        <Link
                          href={`/dashboard/student/resources/${download.id}`}
                        >
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            Open
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
