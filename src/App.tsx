import React, { useState } from 'react';
import { MapPin, Calendar, Users, Car, Bed, UtensilsCrossed, DollarSign, Lightbulb } from 'lucide-react';
import TravelForm from './components/TravelForm';
import TravelPlan from './components/TravelPlan';
import { TravelPreferences, TravelPlanData } from './types/travel';

function App() {
  const [travelPlan, setTravelPlan] = useState<TravelPlanData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateTravelPlan = async (preferences: TravelPreferences) => {
    setIsGenerating(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockPlan: TravelPlanData = {
      destination: preferences.destination,
      duration: preferences.duration,
      people: preferences.people,
      preferences,
      itinerary: generateItinerary(preferences),
      budget: generateBudget(preferences),
      costSavingTips: generateCostSavingTips(preferences)
    };
    
    setTravelPlan(mockPlan);
    setIsGenerating(false);
  };

  const generateItinerary = (preferences: TravelPreferences) => {
    const days = [];
    for (let i = 1; i <= preferences.duration; i++) {
      days.push({
        day: i,
        title: `Day ${i} - ${getActivityTitle(i, preferences.destination)}`,
        activities: getActivitiesForDay(i, preferences.destination),
        accommodation: `${preferences.room} room at recommended ${preferences.room.includes('Hotel') ? 'hotel' : 'accommodation'}`,
        meals: getMealsForDay(preferences.food),
        transport: getTransportForDay(preferences.carType)
      });
    }
    return days;
  };

  const generateBudget = (preferences: TravelPreferences) => {
    const dailyRates = getDailyRates(preferences);
    const totalDays = preferences.duration;
    
    return {
      accommodation: {
        daily: dailyRates.accommodation,
        total: dailyRates.accommodation * totalDays
      },
      food: {
        daily: dailyRates.food,
        total: dailyRates.food * totalDays
      },
      transport: {
        daily: dailyRates.transport,
        total: dailyRates.transport * totalDays
      },
      activities: {
        daily: dailyRates.activities,
        total: dailyRates.activities * totalDays
      },
      grandTotal: (dailyRates.accommodation + dailyRates.food + dailyRates.transport + dailyRates.activities) * totalDays
    };
  };

  const getDailyRates = (preferences: TravelPreferences) => {
    const baseRates = {
      accommodation: preferences.room.includes('Deluxe') ? 120 : preferences.room.includes('Hotel') ? 80 : 45,
      food: preferences.food.includes('Buffet') ? 35 : preferences.food.includes('À la carte') ? 50 : 25,
      transport: preferences.carType === 'SUV' ? 60 : preferences.carType === 'Sedan' ? 40 : 15,
      activities: 40
    };

    // Adjust for group size
    const groupMultiplier = preferences.people > 2 ? 0.85 : 1; // Group discounts
    
    return {
      accommodation: Math.round(baseRates.accommodation * groupMultiplier),
      food: Math.round(baseRates.food * preferences.people),
      transport: Math.round(baseRates.transport * groupMultiplier),
      activities: Math.round(baseRates.activities * preferences.people * 0.9)
    };
  };

  const getActivityTitle = (day: number, destination: string) => {
    const activities = [
      `Explore ${destination} Downtown`,
      'Cultural Heritage Tour',
      'Local Markets & Shopping',
      'Nature & Outdoor Adventures',
      'Food & Culinary Experience',
      'Historical Landmarks',
      'Relaxation & Leisure'
    ];
    return activities[(day - 1) % activities.length];
  };

  const getActivitiesForDay = (day: number, destination: string) => {
    const allActivities = [
      [`Visit ${destination} city center`, 'Explore main attractions', 'Local restaurant lunch'],
      ['Museum visits', 'Cultural performances', 'Traditional craft workshops'],
      ['Local markets tour', 'Shopping districts', 'Souvenir hunting'],
      ['Nature parks', 'Outdoor activities', 'Scenic viewpoints'],
      ['Food tours', 'Cooking classes', 'Local delicacies tasting'],
      ['Historical sites', 'Guided heritage walks', 'Monument visits'],
      ['Spa and wellness', 'Beach/park relaxation', 'Leisure activities']
    ];
    return allActivities[(day - 1) % allActivities.length];
  };

  const getMealsForDay = (foodType: string) => {
    const baseMenu = foodType.includes('Veg') ? 
      ['Vegetarian breakfast', 'Plant-based lunch', 'Vegan dinner options'] :
      ['Continental breakfast', 'Local cuisine lunch', 'Fine dining dinner'];
    
    return foodType.includes('Buffet') ? 
      baseMenu.map(meal => meal.replace('lunch', 'buffet lunch').replace('dinner', 'buffet dinner')) :
      baseMenu;
  };

  const getTransportForDay = (carType: string) => {
    const transportMap = {
      'SUV': 'Private SUV with driver',
      'Sedan': 'Private sedan service',
      'Bike': 'Bike rentals and local transport',
      'Bus': 'Public transport and tour buses'
    };
    return transportMap[carType] || 'Local transportation';
  };

  const generateCostSavingTips = (preferences: TravelPreferences) => [
    'Book accommodations 2-3 weeks in advance for better rates',
    'Consider staying slightly outside city center for lower accommodation costs',
    'Use local public transport instead of private vehicles when possible',
    'Try street food and local eateries for authentic and affordable meals',
    'Look for group discounts on activities and tours',
    'Visit free attractions like parks, markets, and public spaces',
    'Travel during shoulder season for better prices and fewer crowds',
    'Use travel apps for last-minute deals on activities and dining'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
              AI Travel Planner
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create personalized travel itineraries with detailed budgets and cost-saving tips
          </p>
        </header>

        {!travelPlan ? (
          <TravelForm 
            onSubmit={generateTravelPlan} 
            isGenerating={isGenerating}
          />
        ) : (
          <div className="space-y-6">
            <button
              onClick={() => setTravelPlan(null)}
              className="mb-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              ← Plan Another Trip
            </button>
            <TravelPlan plan={travelPlan} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;