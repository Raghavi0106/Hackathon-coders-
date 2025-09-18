import React from 'react';
import { Clock, MapPin, Car, Bed, UtensilsCrossed } from 'lucide-react';
import { DayItinerary } from '../types/travel';

interface ItineraryCardProps {
  day: DayItinerary;
}

const ItineraryCard: React.FC<ItineraryCardProps> = ({ day }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">Day {day.day}</h3>
          <Clock className="h-5 w-5" />
        </div>
        <p className="text-blue-100 mt-1">{day.title}</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Activities */}
        <div>
          <h4 className="flex items-center text-lg font-semibold text-gray-800 mb-3">
            <MapPin className="h-5 w-5 mr-2 text-blue-600" />
            Activities
          </h4>
          <ul className="space-y-2">
            {day.activities.map((activity, index) => (
              <li key={index} className="flex items-center text-gray-600">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                {activity}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          {/* Accommodation */}
          <div>
            <h5 className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <Bed className="h-4 w-4 mr-2 text-orange-500" />
              Stay
            </h5>
            <p className="text-sm text-gray-600">{day.accommodation}</p>
          </div>

          {/* Meals */}
          <div>
            <h5 className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <UtensilsCrossed className="h-4 w-4 mr-2 text-orange-500" />
              Meals
            </h5>
            <ul className="text-sm text-gray-600 space-y-1">
              {day.meals.map((meal, index) => (
                <li key={index}>• {meal}</li>
              ))}
            </ul>
          </div>

          {/* Transport */}
          <div>
            <h5 className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <Car className="h-4 w-4 mr-2 text-orange-500" />
              Transport
            </h5>
            <p className="text-sm text-gray-600">{day.transport}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryCard;