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
import { Input } from '@/components/input';
import { Label } from '@/components/label';
import { RadioGroup, RadioGroupItem } from '@/components/radio-group';
import { Checkbox } from '@/components/checkbox';
import { Textarea } from '@/components/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/select';
import {
  GraduationCap,
  User,
  BookOpen,
  Shield,
  ArrowLeft,
  Mail,
  Lock,
  Phone,
  MapPin,
  Award
} from 'lucide-react';

export default function Register() {
  const [userType, setUserType] = useState('student');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    location: '',
    // Student specific
    grade: '',
    subjects: [],
    // Tutor specific
    qualifications: '',
    experience: '',
    hourlyRate: '',
    bio: '',
    specialties: [],
    // Terms
    agreeTerms: false,
    agreePrivacy: false
  });

  const subjects = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'English',
    'History',
    'Computer Science',
    'Economics',
    'Psychology',
    'Art'
  ];

  const grades = [
    'Elementary (K-5)',
    'Middle School (6-8)',
    'High School (9-12)',
    'College/University',
    'Graduate/Post-Graduate'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubjectToggle = (subject: string) => {
    setFormData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { userType, ...formData });
    // Handle registration logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Create Your Account
            </h1>
            <p className="text-gray-600">
              Join our community of learners and educators
            </p>
          </div>

          <Card className="shadow-xl border-0 bg-white">
            <CardHeader>
              <CardTitle>Choose Your Role</CardTitle>
              <CardDescription>
                Select how you'll be using TutorConnect
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={userType}
                onValueChange={setUserType}
                className="grid grid-cols-3 gap-4 mb-8"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="student" />
                  <Label
                    htmlFor="student"
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-blue-600" />
                    <span>Student</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="tutor" id="tutor" />
                  <Label
                    htmlFor="tutor"
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-purple-600" />
                    <span>Tutor</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="admin" id="admin" />
                  <Label
                    htmlFor="admin"
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>Admin</span>
                  </Label>
                </div>
              </RadioGroup>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Basic Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) =>
                          handleInputChange('firstName', e.target.value)
                        }
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) =>
                          handleInputChange('lastName', e.target.value)
                        }
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange('email', e.target.value)
                        }
                        placeholder="Enter your email"
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="password"
                          type="password"
                          value={formData.password}
                          onChange={(e) =>
                            handleInputChange('password', e.target.value)
                          }
                          placeholder="Create password"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) =>
                            handleInputChange('confirmPassword', e.target.value)
                          }
                          placeholder="Confirm password"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) =>
                            handleInputChange('phone', e.target.value)
                          }
                          placeholder="Your phone number"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="location"
                          value={formData.location}
                          onChange={(e) =>
                            handleInputChange('location', e.target.value)
                          }
                          placeholder="City, State"
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Student Specific Fields */}
                {userType === 'student' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Student Information
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="grade">Grade Level</Label>
                      <Select
                        value={formData.grade}
                        onValueChange={(value) =>
                          handleInputChange('grade', value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your grade level" />
                        </SelectTrigger>
                        <SelectContent>
                          {grades.map((grade) => (
                            <SelectItem key={grade} value={grade}>
                              {grade}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Subjects of Interest</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {subjects.map((subject) => (
                          <div
                            key={subject}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={`subject-${subject}`}
                              checked={formData.subjects.includes(subject)}
                              onCheckedChange={() =>
                                handleSubjectToggle(subject)
                              }
                            />
                            <Label
                              htmlFor={`subject-${subject}`}
                              className="text-sm"
                            >
                              {subject}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Tutor Specific Fields */}
                {userType === 'tutor' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Tutor Information
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="qualifications">Qualifications</Label>
                      <div className="relative">
                        <Award className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                        <Textarea
                          id="qualifications"
                          value={formData.qualifications}
                          onChange={(e) =>
                            handleInputChange('qualifications', e.target.value)
                          }
                          placeholder="List your degrees, certifications, and educational background..."
                          className="pl-10 min-h-[100px]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="experience">Years of Experience</Label>
                        <Input
                          id="experience"
                          value={formData.experience}
                          onChange={(e) =>
                            handleInputChange('experience', e.target.value)
                          }
                          placeholder="e.g., 5"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
                        <Input
                          id="hourlyRate"
                          value={formData.hourlyRate}
                          onChange={(e) =>
                            handleInputChange('hourlyRate', e.target.value)
                          }
                          placeholder="e.g., 45"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={formData.bio}
                        onChange={(e) =>
                          handleInputChange('bio', e.target.value)
                        }
                        placeholder="Tell students about your teaching style and experience..."
                        className="min-h-[120px]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Teaching Specialties</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {subjects.map((subject) => (
                          <div
                            key={subject}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={`specialty-${subject}`}
                              checked={formData.specialties.includes(subject)}
                              onCheckedChange={() =>
                                handleSubjectToggle(subject)
                              }
                            />
                            <Label
                              htmlFor={`specialty-${subject}`}
                              className="text-sm"
                            >
                              {subject}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Admin Note */}
                {userType === 'admin' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Admin Registration:</strong> Admin accounts
                      require approval from existing administrators. You'll
                      receive an email confirmation once your account is
                      reviewed and approved.
                    </p>
                  </div>
                )}

                {/* Terms and Privacy */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={formData.agreeTerms}
                      onCheckedChange={(checked) =>
                        handleInputChange('agreeTerms', checked)
                      }
                    />
                    <Label htmlFor="terms" className="text-sm">
                      I agree to the{' '}
                      <Link
                        href="/terms"
                        className="text-blue-600 hover:underline"
                      >
                        Terms of Service
                      </Link>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="privacy"
                      checked={formData.agreePrivacy}
                      onCheckedChange={(checked) =>
                        handleInputChange('agreePrivacy', checked)
                      }
                    />
                    <Label htmlFor="privacy" className="text-sm">
                      I agree to the{' '}
                      <Link
                        href="/privacy"
                        className="text-blue-600 hover:underline"
                      >
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg"
                  disabled={!formData.agreeTerms || !formData.agreePrivacy}
                >
                  Create Account
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
