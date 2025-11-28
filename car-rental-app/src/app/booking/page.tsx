'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

// Mock data for vehicles
const mockVehicles = [
  {
    id: 1,
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    type: 'Sedan',
    dailyRate: 45,
    weeklyRate: 280,
    image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=400&h=300&fit=crop',
    features: ['Automatic', 'AC', 'GPS Available'],
    location: 'Miami Airport'
  },
  {
    id: 2,
    make: 'Honda',
    model: 'Civic',
    year: 2023,
    type: 'Sedan',
    dailyRate: 40,
    weeklyRate: 250,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=400&h=300&fit=crop',
    features: ['Manual', 'AC', 'Bluetooth'],
    location: 'Downtown Miami'
  },
  {
    id: 3,
    make: 'Ford',
    model: 'Escape',
    year: 2023,
    type: 'SUV',
    dailyRate: 60,
    weeklyRate: 380,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop',
    features: ['Automatic', 'AC', '4WD'],
    location: 'Miami Airport'
  },
  {
    id: 4,
    make: 'BMW',
    model: 'X3',
    year: 2023,
    type: 'Luxury SUV',
    dailyRate: 95,
    weeklyRate: 580,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
    features: ['Automatic', 'Premium Sound', 'Leather Seats'],
    location: 'Downtown Miami'
  },
  {
    id: 5,
    make: 'Nissan',
    model: 'Rogue',
    year: 2023,
    type: 'SUV',
    dailyRate: 55,
    weeklyRate: 340,
    image: 'https://images.unsplash.com/photo-1525609000662-4c7c1c608a8d?w=400&h=300&fit=crop',
    features: ['Automatic', 'AC', 'Backup Camera'],
    location: 'Miami Airport'
  },
  {
    id: 6,
    make: 'Hyundai',
    model: 'Elantra',
    year: 2023,
    type: 'Economy',
    dailyRate: 35,
    weeklyRate: 210,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=400&h=300&fit=crop',
    features: ['Automatic', 'AC', 'Bluetooth'],
    location: 'Downtown Miami'
  }
];

export default function BookingPage() {
  const searchParams = useSearchParams();
  const vehicleId = searchParams.get('vehicleId');
  const pickupDate = searchParams.get('pickup') || '';
  const returnDate = searchParams.get('dropoff') || '';
  const pickupLocation = searchParams.get('pickupLocation') || '';
  const dropoffLocation = searchParams.get('dropoffLocation') || '';
  const extrasParam = searchParams.get('extras');
  const extras = extrasParam ? JSON.parse(extrasParam) : { gps: false, childSeat: false, insurance: false };

  const vehicle = mockVehicles.find(v => v.id === parseInt(vehicleId || '0'));
  
  const [selectedDays, setSelectedDays] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    licenseNumber: '',
    address: '',
    city: '',
    state: '',
    zipCode: ''
  });
  
  const [bookingComplete, setBookingComplete] = useState(false);

  useEffect(() => {
    if (pickupDate && returnDate) {
      const startDate = new Date(pickupDate);
      const endDate = new Date(returnDate);
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setSelectedDays(Math.max(1, diffDays));
    }
  }, [pickupDate, returnDate]);

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Vehicle Not Found</h1>
          <Link href="/vehicles" className="text-blue-600 hover:underline">
            Browse All Vehicles
          </Link>
        </div>
      </div>
    );
  }

  const calculateTotal = () => {
    let total = 0;
    
    // Calculate base rental cost
    if (selectedDays >= 7) {
      // Weekly rate
      const weeks = Math.floor(selectedDays / 7);
      const remainingDays = selectedDays % 7;
      total = (weeks * vehicle.weeklyRate) + (remainingDays * vehicle.dailyRate);
    } else {
      // Daily rate
      total = selectedDays * vehicle.dailyRate;
    }
    
    // Add extras
    if (extras.gps) total += selectedDays * 10; // $10 per day for GPS
    if (extras.childSeat) total += selectedDays * 5; // $5 per day for child seat
    if (extras.insurance) total += selectedDays * 15; // $15 per day for insurance
    
    return total;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the booking data to your backend
    console.log('Booking submitted:', { vehicle, pickupDate, returnDate, pickupLocation, dropoffLocation, extras, formData });
    setBookingComplete(true);
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8 text-center">
            <div className="text-green-500 text-5xl mb-4">✓</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600 mb-6">
              Thank you for your reservation. A confirmation email has been sent to {formData.email}.
            </p>
            
            <div className="bg-blue-50 rounded-lg p-6 mb-6 text-left">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Booking Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Vehicle</p>
                  <p className="font-medium">{vehicle.make} {vehicle.model}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Rental Period</p>
                  <p className="font-medium">{selectedDays} day{selectedDays !== 1 ? 's' : ''}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Pick-up</p>
                  <p className="font-medium">{pickupDate}</p>
                  <p className="text-sm text-gray-600">{pickupLocation}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Drop-off</p>
                  <p className="font-medium">{returnDate}</p>
                  <p className="text-sm text-gray-600">{dropoffLocation}</p>
                </div>
              </div>
            </div>
            
            <Link 
              href="/" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md inline-block"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Link href={`/vehicles/${vehicle.id}`} className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Vehicle Details
        </Link>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Complete Your Booking</h1>
        <p className="text-gray-600 mb-8">Please fill in your details to finalize your reservation</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Renter Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Driver's License Number</label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleInputChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-md"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-md"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
              
              <div className="flex items-center mb-6">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                  I agree to the Terms and Conditions and Privacy Policy
                </label>
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-300"
              >
                Complete Booking - ${calculateTotal()}
              </button>
            </form>
          </div>
          
          <div>
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Booking Summary</h2>
              
              <div className="flex items-center mb-4">
                <img 
                  src={vehicle.image} 
                  alt={`${vehicle.make} ${vehicle.model}`} 
                  className="w-16 h-12 object-cover rounded mr-3"
                />
                <div>
                  <h3 className="font-medium text-gray-800">{vehicle.make} {vehicle.model}</h3>
                  <p className="text-sm text-gray-600">{vehicle.year} • {vehicle.type}</p>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Pick-up</span>
                  <span className="text-gray-800 font-medium">{pickupDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Drop-off</span>
                  <span className="text-gray-800 font-medium">{returnDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location</span>
                  <span className="text-gray-800 font-medium">{pickupLocation}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Rental Period</span>
                  <span className="text-gray-800 font-medium">{selectedDays} day{selectedDays !== 1 ? 's' : ''}</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-600">Rental ({selectedDays} day{selectedDays !== 1 ? 's' : ''})</span>
                    <span className="text-gray-800 font-medium">
                      {selectedDays >= 7 
                        ? `$${Math.floor(selectedDays / 7) * vehicle.weeklyRate + (selectedDays % 7) * vehicle.dailyRate}`
                        : `$${selectedDays * vehicle.dailyRate}`}
                    </span>
                  </div>
                  
                  {extras.gps && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">GPS Navigation</span>
                      <span className="text-gray-800">${selectedDays * 10}</span>
                    </div>
                  )}
                  
                  {extras.childSeat && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Child Safety Seat</span>
                      <span className="text-gray-800">${selectedDays * 5}</span>
                    </div>
                  )}
                  
                  {extras.insurance && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Premium Insurance</span>
                      <span className="text-gray-800">${selectedDays * 15}</span>
                    </div>
                  )}
                  
                  <div className="border-t border-gray-300 pt-3 mt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>${calculateTotal()}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-800 mb-2">One-way Rental Fee</h3>
                <p className="text-sm text-blue-700">
                  A one-way fee of $25 applies when returning to a different location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}