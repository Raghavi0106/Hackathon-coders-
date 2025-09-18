export interface TravelPreferences {
  destination: string;
  people: number;
  duration: number;
  carType: 'SUV' | 'Sedan' | 'Bike' | 'Bus';
  room: 'Standard Hotel' | 'Deluxe Hotel' | 'Standard AC' | 'Standard Non-AC' | 'Hostel';
  food: 'Vegetarian' | 'Non-Vegetarian' | 'Buffet' | 'À la carte';
}

export interface DayItinerary {
  day: number;
  title: string;
  activities: string[];
  accommodation: string;
  meals: string[];
  transport: string;
}

export interface BudgetCategory {
  daily: number;
  total: number;
}

export interface TravelBudget {
  accommodation: BudgetCategory;
  food: BudgetCategory;
  transport: BudgetCategory;
  activities: BudgetCategory;
  grandTotal: number;
}

export interface TravelPlanData {
  destination: string;
  duration: number;
  people: number;
  preferences: TravelPreferences;
  itinerary: DayItinerary[];
  budget: TravelBudget;
  costSavingTips: string[];
}