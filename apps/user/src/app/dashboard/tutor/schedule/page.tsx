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
import { Label } from '@/components/label';
import { Switch } from '@/components/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs';
import { format } from 'date-fns';
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  CheckCircle,
  Clock,
  Eye,
  Plus,
  Settings,
  XCircle
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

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
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      <span>
                        Today's Schedule - {format(new Date(), 'PPPP')}
                      </span>
                    </CardTitle>
                    <CardDescription>
                      Your sessions and available slots for today
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {todaysSchedule.map((slot, index) => (
                        <div
                          key={slot.id || index}
                          className={`p-4 border rounded-lg transition-all duration-200 ${
                            slot.status === 'confirmed'
                              ? 'border-blue-200 bg-blue-50/30'
                              : slot.status === 'available'
                              ? 'border-green-200 bg-green-50/30'
                              : 'border-gray-200 bg-gray-50/30'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div
                                className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                                  slot.status === 'confirmed'
                                    ? 'bg-blue-100 text-blue-700'
                                    : slot.status === 'available'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-100 text-gray-700'
                                }`}
                              >
                                <Clock className="w-4 h-4" />
                                <span className="font-semibold text-sm">
                                  {slot.time}
                                </span>
                              </div>
                              {slot.student ? (
                                <div>
                                  <p className="font-semibold text-gray-900">
                                    {slot.student}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    {slot.subject}
                                  </p>
                                </div>
                              ) : (
                                <div>
                                  <p className="font-medium text-gray-700">
                                    Available Slot
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    Open for booking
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
                                className={
                                  slot.status === 'confirmed'
                                    ? 'bg-blue-600 text-white'
                                    : slot.status === 'available'
                                    ? 'bg-green-100 text-green-800 border-green-300'
                                    : ''
                                }
                              >
                                {slot.status}
                              </Badge>

                              {slot.student ? (
                                <Link href={slot.sessionLink || '#'}>
                                  <Button
                                    size="sm"
                                    className="bg-green-600 hover:bg-green-700"
                                  >
                                    Start Session
                                  </Button>
                                </Link>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-green-600 border-green-300 hover:bg-green-50"
                                >
                                  Block Time
                                </Button>
                              )}
                            </div>
                          </div>

                          {slot.student && (
                            <div className="mt-3 pt-3 border-t border-blue-200">
                              <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center space-x-4 text-blue-700">
                                  <span>
                                    Session Duration:{' '}
                                    {slot.time.split(' - ')[1]}
                                  </span>
                                  <span>Subject: {slot.subject}</span>
                                </div>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-blue-600 hover:text-blue-700"
                                >
                                  View Details
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">
                            Schedule Summary
                          </h4>
                          <p className="text-sm text-gray-600">
                            {todaysSchedule.filter((s) => s.student).length}{' '}
                            confirmed sessions •{' '}
                            {
                              todaysSchedule.filter(
                                (s) => s.status === 'available'
                              ).length
                            }{' '}
                            available slots
                          </p>
                        </div>
                        <Button
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add Slot
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="weekly" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <CalendarIcon className="w-5 h-5 text-purple-600" />
                      <span>Weekly Availability</span>
                    </CardTitle>
                    <CardDescription>
                      Set your regular weekly schedule and time slots
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {Object.entries(weeklySchedule).map(([day, schedule]) => (
                        <div
                          key={day}
                          className={`p-4 border rounded-lg transition-all duration-200 ${
                            schedule.enabled
                              ? 'border-green-200 bg-green-50/30'
                              : 'border-gray-200 bg-gray-50/30'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-24">
                                <span
                                  className={`font-semibold capitalize ${
                                    schedule.enabled
                                      ? 'text-green-800'
                                      : 'text-gray-500'
                                  }`}
                                >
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

                            <div className="flex items-center space-x-2">
                              {schedule.enabled ? (
                                <>
                                  <div className="flex flex-wrap gap-2">
                                    {schedule.slots.map((slot, index) => (
                                      <Badge
                                        key={index}
                                        variant="outline"
                                        className="bg-green-100 text-green-800 border-green-300"
                                      >
                                        {slot}
                                      </Badge>
                                    ))}
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="ml-2"
                                  >
                                    <Settings className="w-4 h-4 mr-1" />
                                    Edit
                                  </Button>
                                </>
                              ) : (
                                <span className="text-sm text-gray-500 italic">
                                  Not available
                                </span>
                              )}
                            </div>
                          </div>

                          {schedule.enabled && schedule.slots.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-green-200">
                              <div className="flex items-center space-x-2 text-sm text-green-700">
                                <Clock className="w-4 h-4" />
                                <span>
                                  {schedule.slots.length} time slot
                                  {schedule.slots.length > 1 ? 's' : ''}{' '}
                                  available
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Plus className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-blue-900">
                          Quick Actions
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-blue-600 border-blue-300"
                        >
                          Copy to Next Week
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-blue-600 border-blue-300"
                        >
                          Set Default Hours
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Calendar */}
            {/* <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2">
                  <CalendarIcon className="w-5 h-5 text-blue-600" />
                  <span>Calendar</span>
                </CardTitle>
                <CardDescription>
                  Select a date to view detailed schedule
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border-0"
                  classNames={{
                    day: 'hover:bg-blue-50 hover:text-blue-600 transition-colors',
                    day_selected: 'bg-blue-600 text-white hover:bg-blue-700',
                    day_today: 'bg-blue-100 text-blue-600 font-semibold'
                  }}
                />
                {selectedDate && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-900">
                      Selected: {format(selectedDate, 'EEEE, MMMM do, yyyy')}
                    </p>
                    <p className="text-xs text-blue-600 mt-1">
                      View detailed schedule for this date
                    </p>
                  </div>
                )}
              </CardContent>
            </Card> */}

            {/* Quick Stats */}
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <span>This Week</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">
                        Confirmed Sessions
                      </span>
                    </div>
                    <span className="font-bold text-blue-600">8</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">
                        Available Hours
                      </span>
                    </div>
                    <span className="font-bold text-green-600">24</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">
                        Pending Requests
                      </span>
                    </div>
                    <span className="font-bold text-orange-600">2</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                      <span className="text-sm text-gray-700">
                        Booked Hours
                      </span>
                    </div>
                    <span className="font-bold text-purple-600">12</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Utilization Rate</span>
                    <span className="font-semibold text-green-600">50%</span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: '50%' }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-indigo-600" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start hover:bg-blue-50 hover:border-blue-300"
                >
                  <CalendarIcon className="w-4 h-4 mr-2 text-blue-600" />
                  <span>Block Time Off</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start hover:bg-green-50 hover:border-green-300"
                >
                  <Settings className="w-4 h-4 mr-2 text-green-600" />
                  <span>Update Rates</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start hover:bg-purple-50 hover:border-purple-300"
                >
                  <Eye className="w-4 h-4 mr-2 text-purple-600" />
                  <span>View Public Profile</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start hover:bg-orange-50 hover:border-orange-300"
                >
                  <Plus className="w-4 h-4 mr-2 text-orange-600" />
                  <span>Add Recurring Slot</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
