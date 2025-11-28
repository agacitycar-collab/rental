'use client';

import { useState, useEffect } from 'react';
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

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState(mockVehicles);
  const [filteredVehicles, setFilteredVehicles] = useState(mockVehicles);
  const [filters, setFilters] = useState({
    location: 'all',
    type: 'all',
    minPrice: 0,
    maxPrice: 200
  });

  useEffect(() => {
    // Apply filters
    const filtered = vehicles.filter(vehicle => {
      return (
        (filters.location === 'all' || vehicle.location.includes(filters.location)) &&
        (filters.type === 'all' || vehicle.type.toLowerCase().includes(filters.type.toLowerCase())) &&
        vehicle.dailyRate >= filters.minPrice &&
        vehicle.dailyRate <= filters.maxPrice
      );
    });
    setFilteredVehicles(filtered);
  }, [filters, vehicles]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Available Vehicles</h1>
        <p className="text-gray-600 mb-8">Select your perfect ride from our fleet</p>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <select
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="all">All Locations</option>
                <option value="Miami">Miami Airport</option>
                <option value="Downtown">Downtown Miami</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
              <select
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="all">All Types</option>
                <option value="sedan">Sedan</option>
                <option value="suv">SUV</option>
                <option value="luxury">Luxury</option>
                <option value="economy">Economy</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price Range: ${filters.minPrice} - ${filters.maxPrice}
              </label>
              <input
                type="range"
                name="maxPrice"
                min="20"
                max="200"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="w-full"
              />
            </div>
            <div className="flex items-end">
              <button 
                onClick={() => setFilters({ location: 'all', type: 'all', minPrice: 0, maxPrice: 200 })}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-md"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map(vehicle => (
            <div key={vehicle.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src={vehicle.image} 
                alt={`${vehicle.make} ${vehicle.model}`} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{vehicle.make} {vehicle.model}</h3>
                    <p className="text-gray-600">{vehicle.year} • {vehicle.type}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded">
                    {vehicle.location}
                  </span>
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <div>
                    <p className="text-2xl font-bold text-gray-800">${vehicle.dailyRate}<span className="text-sm font-normal text-gray-600">/day</span></p>
                    <p className="text-sm text-gray-600">${vehicle.weeklyRate}/week</p>
                  </div>
                  <Link 
                    href={`/vehicles/${vehicle.id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md"
                  >
                    View Details
                  </Link>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {vehicle.features.map((feature, index) => (
                      <span key={index} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredVehicles.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-900 mb-2">No vehicles match your filters</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}