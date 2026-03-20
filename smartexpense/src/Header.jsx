import React from 'react';
import { format } from 'date-fns';

export default function Header() {
  const currentDate = format(new Date(), 'EEE, dd MMM yyyy');

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-linear-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-200 shrink-0">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="2.5" height="14" rx="1.2" fill="white"/>
              <rect x="8" y="3" width="2.2" height="14" rx="1" fill="white" opacity="0.9"/>
              <rect x="8" y="3" width="8.5" height="2.2" rx="1" fill="white" opacity="0.9"/>
              <rect x="8" y="8.9" width="6.5" height="2.2" rx="1" fill="white" opacity="0.9"/>
              <rect x="8" y="14.8" width="8.5" height="2.2" rx="1" fill="white" opacity="0.9"/>
            </svg>
          </div>

          <div className="flex items-baseline gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-indigo-900" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.5px' }}>
              IE <span className="text-violet-600">Track</span>
            </h1>
            <span className="text-sm font-medium text-gray-400 hidden sm:inline-block">Income & Expense Tracker</span>
          </div>
        </div>

        <div className="flex items-center">
          <div className="bg-gray-50 border border-gray-200 rounded-full px-4 py-1.5 text-sm font-medium text-gray-600 shadow-sm">
            {currentDate}
          </div>
        </div>
      </div>
    </header>
  );
}
