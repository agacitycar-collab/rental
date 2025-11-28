'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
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
    image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop',
    features: ['Automatic', 'AC', 'GPS Available', 'Bluetooth', 'Backup Camera'],
    location: 'Miami Airport',
    description: 'The Toyota Camry offers a perfect balance of reliability, comfort, and efficiency. Ideal for city driving and longer trips with its spacious interior and advanced safety features.'
  },
  {
    id: 2,
    make: 'Honda',
    model: 'Civic',
    year: 2023,
    type: 'Sedan',
    dailyRate: 40,
    weeklyRate: 250,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop',
    features: ['Manual', 'AC', 'Bluetooth', 'USB Port', 'Cruise Control'],
    location: 'Downtown Miami',
    description: 'The Honda Civic is known for its fuel efficiency and sporty handling. A perfect choice for navigating city streets with responsive steering and a comfortable ride.'
  },
  {
    id: 3,
    make: 'Ford',
    model: 'Escape',
    year: 2023,
    type: 'SUV',
    dailyRate: 60,
    weeklyRate: 380,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
    features: ['Automatic', 'AC', '4WD', 'Roof Rails', 'Spacious Trunk'],
    location: 'Miami Airport',
    description: 'The Ford Escape provides versatility and space for families or adventurers. With all-wheel drive capability and a roomy interior, it handles various terrains with ease.'
  },
  {
    id: 4,
    make: 'BMW',
    model: 'X3',
    year: 2023,
    type: 'Luxury SUV',
    dailyRate: 95,
    weeklyRate: 580,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
    features: ['Automatic', 'Premium Sound', 'Leather Seats', 'Heated Seats', 'Navigation'],
    location: 'Downtown Miami',
    description: 'Experience luxury and performance with the BMW X3. Features premium materials, advanced technology, and dynamic driving capabilities for an elevated journey.'
  },
  {
    id: 5,
    make: 'Nissan',
    model: 'Rogue',
    year: 2023,
    type: 'SUV',
    dailyRate: 55,
    weeklyRate: 340,
    image: 'https://images.unsplash.com/photo-1525609000662-4c7c1c608a8d?w=800&h=600&fit=crop',
    features: ['Automatic', 'AC', 'Backup Camera', 'Apple CarPlay', 'Android Auto'],
    location: 'Miami Airport',
    description: 'The Nissan Rogue combines style with practicality. It offers a comfortable ride with modern amenities and ample space for passengers and cargo.'
  },
  {
    id: 6,
    make: 'Hyundai',
    model: 'Elantra',
    year: 2023,
    type: 'Economy',
    dailyRate: 35,
    weeklyRate: 210,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop',
    features: ['Automatic', 'AC', 'Bluetooth', 'USB Port', 'Fuel Efficient'],
    location: 'Downtown Miami',
    description: 'The Hyundai Elantra is an excellent choice for budget-conscious travelers. Offers great fuel economy, reliability, and all essential features for comfortable travel.'
  }
];

export default function VehicleDetailPage() {
  const { id } = useParams();
  const vehicleId = Array.isArray(id) ? parseInt(id[0]) : parseInt(id);
  const vehicle = mockVehicles.find(v => v.id === vehicleId);

  const [pickupLocation, setPickupLocation] = useState('Miami Airport');
  const [dropoffLocation, setDropoffLocation] = useState('Miami Airport');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [extras, setExtras] = useState({
    gps: false,
    childSeat: false,
    insurance: false
  });
  const [selectedDays, setSelectedDays] = useState(1);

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

  const handleExtraToggle = (extra: string) => {
    setExtras(prev => ({
      ...prev,
      [extra]: !prev[extra as keyof typeof extras]
    }));
  };

  const handleDateChange = () => {
    if (pickupDate && returnDate) {
      const startDate = new Date(pickupDate);
      const endDate = new Date(returnDate);
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setSelectedDays(Math.max(1, diffDays));
    }
  };

  // Calculate total when dates change
  useState(() => {
    handleDateChange();
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Link href="/vehicles" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Vehicles
        </Link>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img 
                src={vehicle.image} 
                alt={`${vehicle.make} ${vehicle.model}`} 
                className="w-full h-96 object-cover"
              />
            </div>
            
            <div className="md:w-1/2 p-8">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{vehicle.make} {vehicle.model}</h1>
                  <p className="text-gray-600 mt-1">{vehicle.year} • {vehicle.type}</p>
                </div>
                <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded">
                  {vehicle.location}
                </span>
              </div>
              
              <div className="mt-6">
                <p className="text-gray-700">{vehicle.description}</p>
              </div>
              
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Features</h3>
                <div className="flex flex-wrap gap-2">
                  {vehicle.features.map((feature, index) => (
                    <span key={index} className="bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-2xl font-bold text-gray-800">${vehicle.dailyRate}<span className="text-lg font-normal text-gray-600">/day</span></p>
                    <p className="text-gray-600">${vehicle.weeklyRate}/week</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Booking Section */}
          <div className="border-t border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Book This Vehicle</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pick-up Location</label>
                  <select
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md"
                  >
                    <option value="Miami Airport">Miami Airport</option>
                    <option value="Downtown Miami">Downtown Miami</option>
                  </select>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Drop-off Location</label>
                  <select
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md"
                  >
                    <option value="Miami Airport">Miami Airport</option>
                    <option value="Downtown Miami">Downtown Miami</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pick-up Date</label>
                    <input
                      type="date"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Return Date</label>
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-md"
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <p className="text-gray-700">
                    Rental Period: <span className="font-medium">{selectedDays} day{selectedDays !== 1 ? 's' : ''}</span>
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Add Extras</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                      <div>
                        <h4 className="font-medium text-gray-800">GPS Navigation</h4>
                        <p className="text-sm text-gray-600">$10 per day</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={extras.gps}
                          onChange={() => handleExtraToggle('gps')}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                      <div>
                        <h4 className="font-medium text-gray-800">Child Safety Seat</h4>
                        <p className="text-sm text-gray-600">$5 per day</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={extras.childSeat}
                          onChange={() => handleExtraToggle('childSeat')}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                      <div>
                        <h4 className="font-medium text-gray-800">Premium Insurance</h4>
                        <p className="text-sm text-gray-600">$15 per day</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={extras.insurance}
                          onChange={() => handleExtraToggle('insurance')}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Booking Summary</h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rental ({selectedDays} day{selectedDays !== 1 ? 's' : ''})</span>
                      <span className="text-gray-800 font-medium">
                        {selectedDays >= 7 
                          ? `$${Math.floor(selectedDays / 7) * vehicle.weeklyRate + (selectedDays % 7) * vehicle.dailyRate}`
                          : `$${selectedDays * vehicle.dailyRate}`}
                      </span>
                    </div>
                    
                    {extras.gps && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">GPS Navigation</span>
                        <span className="text-gray-800 font-medium">${selectedDays * 10}</span>
                      </div>
                    )}
                    
                    {extras.childSeat && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Child Safety Seat</span>
                        <span className="text-gray-800 font-medium">${selectedDays * 5}</span>
                      </div>
                    )}
                    
                    {extras.insurance && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Premium Insurance</span>
                        <span className="text-gray-800 font-medium">${selectedDays * 15}</span>
                      </div>
                    )}
                    
                    <div className="border-t border-gray-300 pt-3 mt-3">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>${calculateTotal()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Link 
                    href={`/booking?vehicleId=${vehicle.id}&pickup=${pickupDate}&dropoff=${returnDate}&pickupLocation=${pickupLocation}&dropoffLocation=${dropoffLocation}&extras=${JSON.stringify(extras)}`}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md text-center block transition duration-300"
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}