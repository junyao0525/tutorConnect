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
import { Switch } from '@/components/switch';
import { Label } from '@/components/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import { Calendar } from '@/components/calendar';
import {
  ArrowLeft,
  Clock,
  Plus,
  Calendar as CalendarIcon,
  Settings,
  Eye,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { format } from 'date-fns';

export default function TutorSchedule() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [isAvailable, setIsAvailable] = useState(true);

  const weeklySchedule = {
    monday: {
      enabled: true,
      slots: ['9:00 AM - 12:00 PM', '2:00 PM - 6:00 PM']
    },
    tuesday: {
      enabled: true,
      slots: ['10:00 AM - 1:00 PM', '3:00 PM - 7:00 PM']
    },
    wednesday: {
      enabled: true,
      slots: ['9:00 AM - 12:00 PM', '2:00 PM - 5:00 PM']
    },
    thursday: { enabled: true, slots: ['1:00 PM - 6:00 PM'] },
    friday: { enabled: true, slots: ['9:00 AM - 3:00 PM'] },
    saturday: { enabled: false, slots: [] },
    sunday: { enabled: false, slots: [] }
  };

  const pendingBookings = [
    {
      id: 1,
      student: 'Alice Johnson',
      subject: 'Mathematics',
      requestedDate: '2024-01-22',
      requestedTime: '2:00 PM',
      duration: '60 min',
      message: 'Need help with calculus derivatives',
      rate: 45,
      status: 'pending'
    },
    {
      id: 2,
      student: 'Bob Smith',
      subject: 'Mathematics',
      requestedDate: '2024-01-23',
      requestedTime: '10:00 AM',
      duration: '90 min',
      message: 'Exam preparation for linear algebra',
      rate: 50,
      status: 'pending'
    }
  ];

  const todaysSchedule = [
    {
      id: 1,
      student: 'Emma Davis',
      subject: 'Mathematics',
      time: '10:00 AM - 11:00 AM',
      status: 'confirmed',
      sessionLink: '/session/tutor/123'
    },
    {
      id: 2,
      student: 'John Wilson',
      subject: 'Mathematics',
      time: '2:00 PM - 3:30 PM',
      status: 'confirmed',
      sessionLink: '/session/tutor/124'
    },
    {
      id: 3,
      time: '4:00 PM - 6:00 PM',
      status: 'available'
    }
  ];

  const handleAcceptBooking = (bookingId: number) => {
    console.log(`Accepting booking ${bookingId}`);
    // Handle booking acceptance
  };

  const handleRejectBooking = (bookingId: number) => {
    console.log(`Rejecting booking ${bookingId}`);
    // Handle booking rejection
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/tutor">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Schedule Management
              </h1>
              <p className="text-gray-600">
                Manage your availability and bookings
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Label htmlFor="availability">Available for bookings</Label>
              <Switch
                id="availability"
                checked={isAvailable}
                onCheckedChange={setIsAvailable}
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Availability
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="pending" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="pending">Pending Bookings</TabsTrigger>
                <TabsTrigger value="today">Today's Schedule</TabsTrigger>
                <TabsTrigger value="weekly">Weekly Schedule</TabsTrigger>
              </TabsList>

              <TabsContent value="pending" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Booking Requests</CardTitle>
                    <CardDescription>
                      Review and respond to student booking requests
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pendingBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-semibold text-gray-900">
                                {booking.student}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {booking.subject}
                              </p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                                <span>{booking.requestedDate}</span>
                                <span>•</span>
                                <span>{booking.requestedTime}</span>
                                <span>•</span>
                                <span>{booking.duration}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-green-600">
                                ${booking.rate}
                              </p>
                              <Badge variant="secondary">Pending</Badge>
                            </div>
                          </div>

                          <div className="bg-gray-50 p-3 rounded mb-3">
                            <p className="text-sm text-gray-700">
                              <strong>Message:</strong> {booking.message}
                            </p>
                          </div>

                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleAcceptBooking(booking.id)}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Accept
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 border-red-600 hover:bg-red-50"
                              onClick={() => handleRejectBooking(booking.id)}
                            >
                              <XCircle className="w-4 h-4 mr-1" />
                              Decline
                            </Button>
                            <Button size="sm" variant="outline">
                              Counter Offer
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="today" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>
                      Today's Schedule - {format(new Date(), 'PPPP')}
                    </CardTitle>
                    <CardDescription>
                      Your sessions and available slots for today
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {todaysSchedule.map((slot, index) => (
                        <div
                          key={slot.id || index}
                          className="flex items-center justify-between p-4 border rounded-lg"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4 text-gray-400" />
                              <span className="font-medium">{slot.time}</span>
                            </div>
                            {slot.student && (
                              <div>
                                <p className="font-semibold text-gray-900">
                                  {slot.student}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {slot.subject}
                                </p>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center space-x-2">
                            <Badge
                              variant={
                                slot.status === 'confirmed'
                                  ? 'default'
                                  : slot.status === 'available'
                                  ? 'secondary'
                                  : 'outline'
                              }
                            >
                              {slot.status}
                            </Badge>

                            {slot.student && (
                              <Link href={slot.sessionLink || '#'}>
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  Start Session
                                </Button>
                              </Link>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="weekly" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Weekly Availability</CardTitle>
                    <CardDescription>
                      Set your regular weekly schedule
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(weeklySchedule).map(([day, schedule]) => (
                        <div
                          key={day}
                          className="flex items-center justify-between p-4 border rounded-lg"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-20">
                              <span className="font-medium capitalize">
                                {day}
                              </span>
                            </div>
                            <Switch
                              checked={schedule.enabled}
                              onCheckedChange={() => {
                                // Handle schedule toggle
                              }}
                            />
                          </div>

                          {schedule.enabled && (
                            <div className="flex items-center space-x-2">
                              {schedule.slots.map((slot, index) => (
                                <Badge key={index} variant="outline">
                                  {slot}
                                </Badge>
                              ))}
                              <Button size="sm" variant="outline">
                                <Settings className="w-4 h-4 mr-1" />
                                Edit
                              </Button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Confirmed Sessions</span>
                    <span className="font-semibold">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available Hours</span>
                    <span className="font-semibold">24</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pending Requests</span>
                    <span className="font-semibold text-orange-600">2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Booked Hours</span>
                    <span className="font-semibold text-green-600">12</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  Block Time Off
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" />
                  Update Rates
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Eye className="w-4 h-4 mr-2" />
                  View Public Profile
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
