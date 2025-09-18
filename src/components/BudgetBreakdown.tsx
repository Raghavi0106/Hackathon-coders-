import React from 'react';
import { DollarSign, Home, UtensilsCrossed, Car, Camera } from 'lucide-react';
import { TravelBudget } from '../types/travel';

interface BudgetBreakdownProps {
  budget: TravelBudget;
}

const BudgetBreakdown: React.FC<BudgetBreakdownProps> = ({ budget }) => {
  const categories = [
    {
      name: 'Accommodation',
      icon: Home,
      data: budget.accommodation,
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      name: 'Food & Dining',
      icon: UtensilsCrossed,
      data: budget.food,
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      name: 'Transportation',
      icon: Car,
      data: budget.transport,
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-700'
    },
    {
      name: 'Activities',
      icon: Camera,
      data: budget.activities,
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-700'
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <DollarSign className="h-6 w-6 mr-3 text-green-600" />
        Budget Breakdown
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {categories.map((category, index) => (
          <div key={index} className={`${category.lightColor} rounded-xl p-6 border border-gray-100`}>
            <div className="flex items-center justify-between mb-4">
              <category.icon className={`h-6 w-6 ${category.textColor}`} />
              <div className={`w-3 h-3 ${category.color} rounded-full`}></div>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">{category.name}</h4>
            <p className="text-sm text-gray-600 mb-2">
              ${category.data.daily}/day
            </p>
            <p className="text-xl font-bold text-gray-800">
              ${category.data.total.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* Total Summary */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-semibold mb-1">Total Trip Cost</h4>
            <p className="text-gray-300">For {budget.accommodation.total / budget.accommodation.daily} days</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">${budget.grandTotal.toLocaleString()}</p>
            <p className="text-gray-300">${Math.round(budget.grandTotal / (budget.accommodation.total / budget.accommodation.daily))}/day avg</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetBreakdown;