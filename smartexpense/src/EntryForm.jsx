import React, { useState } from 'react';
import { Plus, CalendarDays } from 'lucide-react';
import { format } from 'date-fns';

const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Gift', 'Other'],
  expense: ['Food', 'Travel', 'Bills', 'Groceries', 'Entertainment', 'Shopping', 'Healthcare', 'Other']
};

export default function EntryForm({ onAdd }) {
  const [type, setType] = useState('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES.expense[0]);
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(CATEGORIES[newType][0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount || !date || isNaN(amount) || amount <= 0) return;

    onAdd({
      type,
      description,
      amount: parseFloat(amount),
      category,
      date
    });

    handleReset();
  };

  const handleReset = () => {
    setDescription('');
    setAmount('');
    setDate(format(new Date(), 'yyyy-MM-dd'));
    handleTypeChange(type);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-6">
        <div className="bg-gray-100 p-1.5 rounded-lg flex items-center justify-center">
          <Plus className="w-4 h-4 text-gray-600" strokeWidth={3} />
        </div>
        <h2 className="text-lg font-bold text-gray-900">Add New Entry</h2>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">

        <div className="w-full bg-slate-100 p-1 rounded-xl flex items-center mb-6">
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold rounded-lg transition-all ${type === 'income' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            Income
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold rounded-lg transition-all ${type === 'expense' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}
          >
            <div className="w-2 h-2 rounded-full bg-rose-500"></div>
            Expense
          </button>
        </div>

        <div className="space-y-4 flex-1">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 ml-1">Description</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Salary, EMI, Groceries..."
              className="w-full rounded-xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 px-4 py-2.5 text-sm text-gray-900 outline-none transition-all placeholder-gray-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 ml-1">Amount</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-gray-500 font-medium sm:text-sm">₹</span>
              </div>
              <input
                type="number"
                required
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full rounded-xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 pl-8 pr-4 py-2.5 text-sm text-gray-900 outline-none transition-all placeholder-gray-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 ml-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 px-4 py-2.5 text-sm text-gray-900 outline-none transition-all appearance-none"
              style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em', paddingRight: '2.5rem' }}
            >
              {CATEGORIES[type].map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5 ml-1">Date</label>
            <div className="relative">
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 px-4 py-2.5 text-sm text-gray-900 outline-none transition-all appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full"
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <CalendarDays className="w-4 h-4 text-gray-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl transition-all shadow-sm focus:ring-4 focus:ring-indigo-600/20 active:scale-[0.98]"
          >
            Add Entry
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-6 bg-slate-100 hover:bg-slate-200 text-gray-700 font-semibold py-2.5 rounded-xl transition-all shadow-sm active:scale-[0.98]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
