
import React, { useState, useEffect } from 'react';
import { EDUCATION_OFFICES } from './constants';
import { School, Meal } from './types';
import { fetchSchoolInfo, fetchMealInfo } from './services/neisService';
import MealCard from './components/MealCard';

const App: React.FC = () => {
  // Form state - 초기값을 빈 문자열로 설정하여 사용자가 선택하도록 유도
  const [atptCode, setAtptCode] = useState('');
  const [schoolNameInput, setSchoolNameInput] = useState('');
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    return d.toISOString().split('T')[0];
  });

  // Data state
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!atptCode) {
      setError('교육청을 먼저 선택해주세요.');
      return;
    }
    if (!schoolNameInput.trim()) {
      setError('학교명을 입력해주세요.');
      return;
    }

    setLoading(true);
    setError('');
    setMeals([]);
    
    try {
      // 1. Find school first
      const schools = await fetchSchoolInfo(atptCode, schoolNameInput);
      
      if (schools.length === 0) {
        setError('학교 정보를 찾을 수 없습니다. 학교명이나 교육청을 다시 확인해주세요.');
        setLoading(false);
        return;
      }

      const school = schools[0]; // Take the first match
      setSelectedSchool(school);

      // 2. Fetch meals using school codes
      const sDate = startDate.replace(/-/g, '');
      const eDate = endDate.replace(/-/g, '');
      
      const mealData = await fetchMealInfo(school.ATPT_OFCDC_SC_CODE, school.SD_SCHUL_CODE, sDate, eDate);
      
      if (mealData.length === 0) {
        setError('해당 기간에 조회된 급식 정보가 없습니다.');
      } else {
        setMeals(mealData);
      }
    } catch (err) {
      setError('정보를 가져오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header Section */}
      <header className="bg-indigo-600 pt-12 pb-24 px-6 md:px-12 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">학교 급식 정보 조회</h1>
          </div>
          <p className="text-indigo-100 text-lg opacity-90">전국의 학교 식단을 날짜별로 간편하게 확인해보세요.</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 -mt-16">
        {/* Search Panel */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-10 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-3">
              <label className="block text-sm font-bold text-gray-700 mb-2">교육청 선택</label>
              <select 
                value={atptCode}
                onChange={(e) => setAtptCode(e.target.value)}
                className={`w-full h-14 border rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-gray-800 ${!atptCode ? 'bg-indigo-50 border-indigo-200' : 'bg-gray-50 border-gray-200 focus:bg-white'}`}
              >
                <option value="" disabled>교육청을 선택하세요</option>
                {EDUCATION_OFFICES.map(office => (
                  <option key={office.code} value={office.code}>{office.name}</option>
                ))}
              </select>
            </div>
            
            <div className="md:col-span-3">
              <label className="block text-sm font-bold text-gray-700 mb-2">학교명 입력</label>
              <input 
                type="text" 
                placeholder="예: 휘문고등학교"
                value={schoolNameInput}
                onChange={(e) => setSchoolNameInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full h-14 bg-gray-50 border-gray-200 border rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-gray-800 placeholder-gray-400"
              />
            </div>

            <div className="md:col-span-4">
              <label className="block text-sm font-bold text-gray-700 mb-2">조회 기간</label>
              <div className="flex items-center gap-2">
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full h-14 bg-gray-50 border-gray-200 border rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-gray-800 text-sm"
                />
                <span className="text-gray-400 font-medium">~</span>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full h-14 bg-gray-50 border-gray-200 border rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-gray-800 text-sm"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <button 
                onClick={handleSearch}
                disabled={loading}
                className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                {loading ? (
                   <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                   </svg>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span>조회</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Current Selection Info */}
        {selectedSchool && !error && (
          <div className="flex items-center gap-3 mb-8 bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 animate-in fade-in duration-500">
            <div className="bg-indigo-500 p-1.5 rounded-full">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-indigo-900 font-semibold">
              현재 선택된 학교: <span className="underline decoration-indigo-300 underline-offset-4">{selectedSchool.SCHUL_NM}</span>
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-600 px-6 py-4 rounded-2xl mb-8 flex items-center gap-3 animate-in slide-in-from-top-2 duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="font-medium text-sm md:text-base">{error}</span>
          </div>
        )}

        {/* Results List */}
        {meals.length > 0 ? (
          <div className="flex overflow-x-auto pb-6 gap-6 scrollbar-hide snap-x">
            {meals.map((meal, index) => (
              <div key={`${meal.MLSV_YMD}-${meal.MMEAL_SC_NM}-${index}`} className="snap-start">
                <MealCard meal={meal} />
              </div>
            ))}
          </div>
        ) : !loading && !error && (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
             <div className="bg-gray-100 p-6 rounded-full mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-lg font-medium">교육청을 선택하고 학교명을 입력하여 급식 정보를 확인해보세요.</p>
          </div>
        )}
      </main>

      <footer className="mt-20 text-center text-gray-400 text-xs md:text-sm px-6">
        <p>© 2024 NEIS School Meal Finder. All rights reserved.</p>
        <p className="mt-1">Data provided by Education Public Data Portal (NEIS)</p>
      </footer>
    </div>
  );
};

export default App;
