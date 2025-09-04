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
import { Input } from '@/components/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/select';
import { Slider } from '@/components/slider';
import {
  Search,
  Filter,
  Star,
  MapPin,
  Clock,
  Video,
  MessageCircle,
  Heart,
  ArrowLeft,
  SlidersHorizontal
} from 'lucide-react';

export default function FindTutors() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [priceRange, setPriceRange] = useState([20, 100]);
  const [sortBy, setSortBy] = useState('rating');

  const tutors = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      subject: 'Mathematics',
      rating: 4.9,
      reviews: 127,
      hourlyRate: 45,
      avatar:
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      specialties: ['Calculus', 'Statistics', 'Linear Algebra'],
      availability: 'Available Now',
      location: 'New York, NY',
      experience: '8 years',
      responseTime: '< 1 hour',
      completedSessions: 342,
      bio: 'Experienced mathematics professor with a passion for making complex concepts easy to understand.'
    },
    {
      id: 2,
      name: 'Prof. Michael Johnson',
      subject: 'Physics',
      rating: 4.8,
      reviews: 89,
      hourlyRate: 50,
      avatar:
        'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      specialties: ['Quantum Physics', 'Thermodynamics', 'Mechanics'],
      availability: 'Next Available: 2:00 PM',
      location: 'Boston, MA',
      experience: '12 years',
      responseTime: '< 2 hours',
      completedSessions: 198,
      bio: 'Physics professor at MIT with expertise in quantum mechanics and thermodynamics.'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      subject: 'Computer Science',
      rating: 4.95,
      reviews: 203,
      hourlyRate: 55,
      avatar:
        'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      specialties: ['Python', 'Data Structures', 'Web Development'],
      availability: 'Available Now',
      location: 'San Francisco, CA',
      experience: '6 years',
      responseTime: '< 30 minutes',
      completedSessions: 456,
      bio: 'Software engineer turned educator with expertise in modern programming languages and frameworks.'
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      subject: 'Chemistry',
      rating: 4.7,
      reviews: 156,
      hourlyRate: 40,
      avatar:
        'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      specialties: ['Organic Chemistry', 'Biochemistry', 'General Chemistry'],
      availability: 'Available Tomorrow',
      location: 'Chicago, IL',
      experience: '10 years',
      responseTime: '< 1 hour',
      completedSessions: 298,
      bio: 'Chemistry professor with a focus on organic chemistry and laboratory techniques.'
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

  const filteredTutors = tutors.filter((tutor) => {
    const matchesSearch =
      tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutor.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutor.specialties.some((spec) =>
        spec.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesSubject =
      selectedSubject === 'all' ||
      tutor.subject.toLowerCase() === selectedSubject;
    const matchesPrice =
      tutor.hourlyRate >= priceRange[0] && tutor.hourlyRate <= priceRange[1];

    return matchesSearch && matchesSubject && matchesPrice;
  });

  const sortedTutors = [...filteredTutors].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'price-low':
        return a.hourlyRate - b.hourlyRate;
      case 'price-high':
        return b.hourlyRate - a.hourlyRate;
      case 'reviews':
        return b.reviews - a.reviews;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4 mb-6">
            <Link href="/dashboard/student">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Find Tutors</h1>
              <p className="text-gray-600">
                Discover qualified tutors for personalized learning
              </p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search tutors or subjects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
            </div>

            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select Subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {subjects.map((subject) => (
                  <SelectItem key={subject} value={subject.toLowerCase()}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="reviews">Most Reviews</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price Range Filter */}
          <Card className="mt-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Hourly Rate</span>
                <span className="text-sm text-gray-600">
                  ${priceRange[0]} - ${priceRange[1]}
                </span>
              </div>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={150}
                min={10}
                step={5}
                className="w-full"
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tutors Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">Found {sortedTutors.length} tutors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedTutors.map((tutor) => (
            <Card
              key={tutor.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <Avatar className="w-16 h-16 ring-2 ring-blue-100">
                    <AvatarImage src={tutor.avatar} alt={tutor.name} />
                    <AvatarFallback className="bg-blue-100 text-blue-600 text-lg font-semibold">
                      {tutor.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <Button variant="ghost" size="sm">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>

                <div>
                  <CardTitle className="text-xl text-gray-900">
                    {tutor.name}
                  </CardTitle>
                  <CardDescription className="text-base text-gray-600 mb-2">
                    {tutor.subject}
                  </CardDescription>

                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{tutor.rating}</span>
                      <span>({tutor.reviews})</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{tutor.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                    <span>{tutor.experience} experience</span>
                    <span>•</span>
                    <span>{tutor.completedSessions} sessions</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{tutor.responseTime}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {tutor.bio}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {tutor.specialties.slice(0, 3).map((specialty) => (
                      <Badge
                        key={specialty}
                        variant="secondary"
                        className="bg-blue-50 text-blue-700 text-xs"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        ${tutor.hourlyRate}
                        <span className="text-sm text-gray-500 font-normal">
                          /hour
                        </span>
                      </div>
                      <div className="text-sm text-green-600 font-medium">
                        {tutor.availability}
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Link
                      href={`/dashboard/student/book-session/${tutor.id}`}
                      className="flex-1"
                    >
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        Book Session
                      </Button>
                    </Link>
                    <Button variant="outline" size="icon">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                    <Link href={`/dashboard/student/tutors/${tutor.id}`}>
                      <Button variant="outline" size="icon">
                        <Video className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
