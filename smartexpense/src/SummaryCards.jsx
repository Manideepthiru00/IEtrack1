import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
};

export default function SummaryCards({ income, expenses, balance }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-emerald-500"></div>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-3">Total Income</h3>
          <div className="bg-gray-100 p-1.5 rounded-lg">
            <ArrowUp className="w-4 h-4 text-emerald-600" />
          </div>
        </div>
        <div className="ml-3">
          <p className="text-3xl font-extrabold text-emerald-600 font-sans tracking-tight mb-1">{formatCurrency(income)}</p>
          <p className="text-sm font-medium text-gray-400">Credited this period</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-rose-500"></div>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-3">Total Expenses</h3>
          <div className="bg-gray-100 p-1.5 rounded-lg">
            <ArrowDown className="w-4 h-4 text-rose-500" />
          </div>
        </div>
        <div className="ml-3">
          <p className="text-3xl font-extrabold text-rose-600 font-sans tracking-tight mb-1">{formatCurrency(expenses)}</p>
          <p className="text-sm font-medium text-gray-400">Debited this period</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-indigo-500 hidden sm:block"></div>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xs font-bold tracking-widest text-gray-500 uppercase ml-3">Net Balance</h3>
          <div className="bg-gray-100 p-1.5 rounded-lg">
            <span className="font-bold text-gray-700 text-sm px-1 leading-none shadow-sm">₹</span>
          </div>
        </div>
        <div className="ml-3">
          <p className="text-3xl font-extrabold text-gray-900 font-sans tracking-tight mb-1">{formatCurrency(balance)}</p>
          <p className="text-sm font-medium text-gray-400">Balanced — income equals expenses</p>
        </div>
      </div>
    </div>
  );
}
