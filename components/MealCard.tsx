
import React from 'react';
import { Meal } from '../types';
import { parseMenu, formatDateForDisplay } from '../services/neisService';

interface MealCardProps {
  meal: Meal;
}

const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  const menuItems = parseMenu(meal.DDISH_NM);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full min-w-[300px] flex-shrink-0 transition-all hover:shadow-md">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">
            {formatDateForDisplay(meal.MLSV_YMD)}
          </h3>
          <span className="inline-block px-3 py-0.5 mt-2 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-full">
            {meal.MMEAL_SC_NM}
          </span>
        </div>
        <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg text-sm font-bold">
          {meal.CAL_INFO}
        </div>
      </div>

      <div className="mt-2">
        <p className="text-sm text-gray-400 mb-3 font-medium">오늘의 메뉴</p>
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index} className="text-gray-700 text-[15px] leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MealCard;
