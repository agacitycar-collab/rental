'use client';

import { useState } from 'react';
import Link from 'next/link';

// Mock data for bookings
const mockBookings = [
  {
    id: 1,
    vehicle: 'Toyota Camry',
    customer: 'John Smith',
    email: 'john@example.com',
    pickupDate: '2023-06-15',
    returnDate: '2023-06-20',
    pickupLocation: 'Miami Airport',
    dropoffLocation: 'Downtown Miami',
    status: 'confirmed',
    total: 250
  },
  {
    id: 2,
    vehicle: 'Honda Civic',
    customer: 'Sarah Johnson',
    email: 'sarah@example.com',
    pickupDate: '2023-06-18',
    returnDate: '2023-06-22',
    pickupLocation: 'Downtown Miami',
    dropoffLocation: 'Miami Airport',
    status: 'picked-up',
    total: 180
  },
  {
    id: 3,
    vehicle: 'Ford Escape',
    customer: 'Michael Brown',
    email: 'michael@example.com',
    pickupDate: '2023-06-20',
    returnDate: '2023-06-25',
    pickupLocation: 'Miami Airport',
    dropoffLocation: 'Miami Airport',
    status: 'confirmed',
    total: 320
  },
  {
    id: 4,
    vehicle: 'BMW X3',
    customer: 'Emily Davis',
    email: 'emily@example.com',
    pickupDate: '2023-06-22',
    returnDate: '2023-06-25',
    pickupLocation: 'Downtown Miami',
    dropoffLocation: 'Downtown Miami',
    status: 'returned',
    total: 315
  },
  {
    id: 5,
    vehicle: 'Nissan Rogue',
    customer: 'Robert Wilson',
    email: 'robert@example.com',
    pickupDate: '2023-06-25',
    returnDate: '2023-06-30',
    pickupLocation: 'Miami Airport',
    dropoffLocation: 'Downtown Miami',
    status: 'confirmed',
    total: 290
  }
];

export default function AdminDashboard() {
  const [bookings, setBookings] = useState(mockBookings);
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredBookings = statusFilter === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === statusFilter);

  const updateBookingStatus = (id: number, newStatus: string) => {
    setBookings(bookings.map(booking => 
      booking.id === id ? { ...booking, status: newStatus } : booking
    ));
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'picked-up': return 'bg-yellow-100 text-yellow-800';
      case 'returned': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            ← Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Booking Management</h2>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="p-2 border border-gray-300 rounded-md"
              >
                <option value="all">All Statuses</option>
                <option value="confirmed">Confirmed</option>
                <option value="picked-up">Picked Up</option>
                <option value="returned">Returned</option>
              </select>
            </div>
          </div>

          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Booking ID
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vehicle
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dates
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Locations
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{booking.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{booking.customer}</div>
                      <div className="text-sm text-gray-500">{booking.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {booking.vehicle}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div>{booking.pickupDate}</div>
                      <div className="text-gray-400">to {booking.returnDate}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="font-medium">{booking.pickupLocation}</div>
                      <div className="text-gray-400">to {booking.dropoffLocation}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.status)}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${booking.total}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex flex-col space-y-2">
                        <select
                          value={booking.status}
                          onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                          className="text-xs p-1 border border-gray-300 rounded"
                        >
                          <option value="confirmed">Confirmed</option>
                          <option value="picked-up">Picked Up</option>
                          <option value="returned">Returned</option>
                        </select>
                        <button className="text-blue-600 hover:text-blue-900 text-xs">
                          View Details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Total Bookings</h3>
            <p className="text-3xl font-bold text-blue-600">{bookings.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Active Rentals</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {bookings.filter(b => b.status === 'picked-up').length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Completed</h3>
            <p className="text-3xl font-bold text-green-600">
              {bookings.filter(b => b.status === 'returned').length}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <div className="flex-shrink-0">
                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2"></div>
              </div>
              <p className="ml-3 text-sm text-gray-700">
                <span className="font-medium">John Smith</span> confirmed booking #1 for Toyota Camry
              </p>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0">
                <div className="h-2 w-2 rounded-full bg-yellow-500 mt-2"></div>
              </div>
              <p className="ml-3 text-sm text-gray-700">
                <span className="font-medium">Sarah Johnson</span> picked up Honda Civic (booking #2)
              </p>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0">
                <div className="h-2 w-2 rounded-full bg-green-500 mt-2"></div>
              </div>
              <p className="ml-3 text-sm text-gray-700">
                <span className="font-medium">Emily Davis</span> returned BMW X3 (booking #4)
              </p>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}