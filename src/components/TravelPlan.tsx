import React from 'react';
import { MapPin, Users, Calendar, DollarSign, Lightbulb, Car, Bed, UtensilsCrossed } from 'lucide-react';
import { TravelPlanData } from '../types/travel';
import ItineraryCard from './ItineraryCard';
import BudgetBreakdown from './BudgetBreakdown';
import CostSavingTips from './CostSavingTips';

interface TravelPlanProps {
  plan: TravelPlanData;
}

const TravelPlan: React.FC<TravelPlanProps> = ({ plan }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Trip Overview */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Your {plan.destination} Adventure
          </h2>
          <div className="flex items-center justify-center space-x-6 text-gray-600">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-blue-600" />
              <span>{plan.duration} days</span>
            </div>
            <div className="flex items-center">
              <Users className="h-5 w-5 mr-2 text-blue-600" />
              <span>{plan.people} {plan.people === 1 ? 'traveler' : 'travelers'}</span>
            </div>
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-green-600" />
              <span className="font-semibold">${plan.budget.grandTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Preferences Summary */}
        <div className="grid md:grid-cols-3 gap-4 bg-gray-50 rounded-xl p-6">
          <div className="flex items-center">
            <Car className="h-5 w-5 mr-3 text-orange-500" />
            <div>
              <p className="text-sm text-gray-600">Transport</p>
              <p className="font-semibold">{plan.preferences.carType}</p>
            </div>
          </div>
          <div className="flex items-center">
            <Bed className="h-5 w-5 mr-3 text-orange-500" />
            <div>
              <p className="text-sm text-gray-600">Accommodation</p>
              <p className="font-semibold">{plan.preferences.room}</p>
            </div>
          </div>
          <div className="flex items-center">
            <UtensilsCrossed className="h-5 w-5 mr-3 text-orange-500" />
            <div>
              <p className="text-sm text-gray-600">Food</p>
              <p className="font-semibold">{plan.preferences.food}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Budget Overview */}
      <BudgetBreakdown budget={plan.budget} />

      {/* Day-by-Day Itinerary */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-800 flex items-center">
          <Calendar className="h-6 w-6 mr-3 text-blue-600" />
          Day-by-Day Itinerary
        </h3>
        <div className="grid gap-6">
          {plan.itinerary.map((day, index) => (
            <ItineraryCard key={index} day={day} />
          ))}
        </div>
      </div>

      {/* Cost Saving Tips */}
      <CostSavingTips tips={plan.costSavingTips} />
    </div>
  );
};

export default TravelPlan;