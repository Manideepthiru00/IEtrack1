import React, { useState } from 'react';
import { Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
};

export default function TransactionList({ transactions, onDelete }) {
  const [filter, setFilter] = useState('all');

  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'all') return true;
    return t.type === filter;
  });

  if (transactions.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-gray-50/50">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl font-bold text-gray-400">₹</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">No entries found</h3>
        <p className="text-sm text-gray-500 max-w-[250px] mx-auto">
          Add your first income or expense using the form
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-1 bg-white border border-gray-200 p-1 rounded-xl shadow-sm">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 text-xs font-semibold tracking-wide uppercase rounded-lg transition-colors ${filter === 'all' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('income')}
            className={`px-4 py-1.5 text-xs font-semibold tracking-wide uppercase rounded-lg transition-colors ${filter === 'income' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Income
          </button>
          <button
            onClick={() => setFilter('expense')}
            className={`px-4 py-1.5 text-xs font-semibold tracking-wide uppercase rounded-lg transition-colors ${filter === 'expense' ? 'bg-rose-50 text-rose-700' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Expense
          </button>
        </div>
        <div className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
          {filteredTransactions.length} entries
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="py-3 px-6 text-xs font-bold tracking-widest text-gray-500 uppercase">Description</th>
              <th className="py-3 px-6 text-xs font-bold tracking-widest text-gray-500 uppercase">Date</th>
              <th className="py-3 px-6 text-xs font-bold tracking-widest text-gray-500 uppercase whitespace-nowrap text-right">Amount</th>
              <th className="py-3 px-6 text-xs font-bold tracking-widest text-gray-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="border-b border-gray-50 hover:bg-slate-50/50 transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full flex-shrink-0 ${transaction.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                      {transaction.type === 'income' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{transaction.description}</p>
                      <p className="text-xs font-medium text-gray-500 mt-0.5">{transaction.category}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 text-sm font-medium text-gray-600 whitespace-nowrap">
                  {format(parseISO(transaction.date), 'dd MMM yyyy')}
                </td>
                <td className="py-4 px-6 text-right whitespace-nowrap">
                  <span className={`text-sm font-bold ${transaction.type === 'income' ? 'text-emerald-600' : 'text-gray-900'}`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    title="Delete entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="4" className="py-8 text-center text-sm font-medium text-gray-500 bg-gray-50/50">
                  No {filter !== 'all' ? filter : ''} entries found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
