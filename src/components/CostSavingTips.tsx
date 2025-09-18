import React from 'react';
import { Lightbulb, DollarSign } from 'lucide-react';

interface CostSavingTipsProps {
  tips: string[];
}

const CostSavingTips: React.FC<CostSavingTipsProps> = ({ tips }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Lightbulb className="h-6 w-6 mr-3 text-yellow-500" />
        Money-Saving Tips
      </h3>
      
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
        <div className="flex items-center mb-4">
          <DollarSign className="h-5 w-5 mr-2 text-yellow-600" />
          <p className="text-sm font-semibold text-yellow-800">
            Save money without compromising your travel experience
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {tips.map((tip, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                {index + 1}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CostSavingTips;