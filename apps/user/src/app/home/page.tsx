'use client';

import { useState, useEffect } from 'react';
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
import {
  BookOpen,
  Users,
  Clock,
  Star,
  Search,
  GraduationCap,
  Video,
  MessageCircle,
  Palette,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const featuredTutors = [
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
      availability: 'Available Now'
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
      availability: 'Next Available: 2:00 PM'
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
      availability: 'Available Now'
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

  const stats = [
    {
      label: 'Active Students',
      value: '2,847',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      label: 'Qualified Tutors',
      value: '429',
      icon: GraduationCap,
      color: 'text-purple-600'
    },
    {
      label: 'Sessions Completed',
      value: '15,230',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      label: 'Average Rating',
      value: '4.8/5',
      icon: Star,
      color: 'text-yellow-600'
    }
  ];

  const features = [
    {
      title: 'Interactive Whiteboard',
      description: 'Collaborative digital workspace for visual learning',
      icon: Palette,
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      title: 'HD Video Sessions',
      description: 'Crystal clear video calls with screen sharing',
      icon: Video,
      color: 'bg-purple-50 text-purple-600 border-purple-200'
    },
    {
      title: 'Real-time Chat',
      description: 'Instant messaging and file sharing capabilities',
      icon: MessageCircle,
      color: 'bg-green-50 text-green-600 border-green-200'
    },
    {
      title: 'Study Resources',
      description: 'Access to curated materials and practice tests',
      icon: BookOpen,
      color: 'bg-orange-50 text-orange-600 border-orange-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Learn with Expert
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}
              Tutors
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect with qualified tutors for personalized learning experiences.
            Book on-demand sessions or schedule lessons that fit your lifestyle.
          </p>

          {/* Search Section */}
          <div className="max-w-4xl mx-auto mb-12">
            <Card className="p-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Search for tutors or subjects..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-12 text-lg border-gray-200 focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <Select
                  value={selectedSubject}
                  onValueChange={setSelectedSubject}
                >
                  <SelectTrigger className="md:w-48 h-12 border-gray-200">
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
                <Button className="h-12 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Search Tutors
                </Button>
              </div>
            </Card>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="p-6 text-center border-0 bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-all duration-300"
              >
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tutors */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Tutors
            </h2>
            <p className="text-xl text-gray-600">
              Learn from our top-rated, verified tutors
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredTutors.map((tutor) => (
              <Card
                key={tutor.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-16 h-16 ring-2 ring-blue-100">
                      <AvatarImage src={tutor.avatar} alt={tutor.name} />
                      <AvatarFallback className="bg-blue-100 text-blue-600 text-lg font-semibold">
                        {tutor.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-xl text-gray-900">
                        {tutor.name}
                      </CardTitle>
                      <CardDescription className="text-base text-gray-600">
                        {tutor.subject}
                      </CardDescription>
                      <div className="flex items-center space-x-2 mt-2">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold">
                            {tutor.rating}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500">
                          ({tutor.reviews} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {tutor.specialties.map((specialty) => (
                        <Badge
                          key={specialty}
                          variant="secondary"
                          className="bg-blue-50 text-blue-700"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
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
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      Book Session
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Interactive Learning Tools
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need for effective online tutoring
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`p-6 text-center border-2 hover:shadow-lg transition-all duration-300 ${feature.color}`}
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-white rounded-xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm opacity-80">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of students who are already improving their grades
            with personalized tutoring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register?type=student">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-50 px-8"
              >
                Find a Tutor
              </Button>
            </Link>
            <Link href="/register?type=tutor">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8"
              >
                Become a Tutor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">TutorConnect</span>
              </div>
              <p className="text-gray-400 text-sm">
                Connecting students with qualified tutors for personalized
                learning experiences.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Students</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link
                    href="/tutors"
                    className="hover:text-white transition-colors"
                  >
                    Find Tutors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/subjects"
                    className="hover:text-white transition-colors"
                  >
                    Browse Subjects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="hover:text-white transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources"
                    className="hover:text-white transition-colors"
                  >
                    Study Resources
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Tutors</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link
                    href="/become-tutor"
                    className="hover:text-white transition-colors"
                  >
                    Become a Tutor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tutor-resources"
                    className="hover:text-white transition-colors"
                  >
                    Teaching Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/earnings"
                    className="hover:text-white transition-colors"
                  >
                    Earnings
                  </Link>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="hover:text-white transition-colors"
                  >
                    Support
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="hover:text-white transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 TutorConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
