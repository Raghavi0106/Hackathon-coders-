import React, { useState } from 'react';
import { MapPin, Users, Calendar, Car, Bed, UtensilsCrossed, Plane } from 'lucide-react';
import { TravelPreferences } from '../types/travel';

interface TravelFormProps {
  onSubmit: (preferences: TravelPreferences) => void;
  isGenerating: boolean;
}

const TravelForm: React.FC<TravelFormProps> = ({ onSubmit, isGenerating }) => {
  const [formData, setFormData] = useState<TravelPreferences>({
    destination: '',
    people: 2,
    duration: 3,
    carType: 'Sedan',
    room: 'Standard Hotel',
    food: 'Non-Vegetarian'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.destination.trim()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (field: keyof TravelPreferences, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Trip Details */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                Destination
              </label>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => handleInputChange('destination', e.target.value)}
                placeholder="e.g., Paris, Tokyo, New York"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                <Users className="h-4 w-4 mr-2 text-blue-600" />
                Number of People
              </label>
              <select
                value={formData.people}
                onChange={(e) => handleInputChange('people', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                Duration (Days)
              </label>
              <select
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                {Array.from({ length: 14 }, (_, i) => i + 1).map(days => (
                  <option key={days} value={days}>{days} {days === 1 ? 'Day' : 'Days'}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Travel Preferences</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                  <Car className="h-4 w-4 mr-2 text-orange-500" />
                  Transportation
                </label>
                <select
                  value={formData.carType}
                  onChange={(e) => handleInputChange('carType', e.target.value as TravelPreferences['carType'])}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="Bike">Bike/Scooter</option>
                  <option value="Bus">Public Transport</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                  <Bed className="h-4 w-4 mr-2 text-orange-500" />
                  Accommodation
                </label>
                <select
                  value={formData.room}
                  onChange={(e) => handleInputChange('room', e.target.value as TravelPreferences['room'])}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="Standard Hotel">Standard Hotel</option>
                  <option value="Deluxe Hotel">Deluxe Hotel</option>
                  <option value="Standard AC">Standard AC Room</option>
                  <option value="Standard Non-AC">Standard Non-AC Room</option>
                  <option value="Hostel">Hostel</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
                  <UtensilsCrossed className="h-4 w-4 mr-2 text-orange-500" />
                  Food Preference
                </label>
                <select
                  value={formData.food}
                  onChange={(e) => handleInputChange('food', e.target.value as TravelPreferences['food'])}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                  <option value="Buffet">Buffet Style</option>
                  <option value="À la carte">À la carte</option>
                </select>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={!formData.destination.trim() || isGenerating}
              className="w-full bg-gradient-to-r from-blue-600 to-orange-500 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-orange-600 transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Generating Your Perfect Trip...
                </>
              ) : (
                <>
                  <Plane className="h-5 w-5 mr-3" />
                  Generate Travel Plan
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TravelForm;