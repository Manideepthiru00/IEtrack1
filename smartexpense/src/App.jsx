import React, { useState, useEffect } from 'react';
import Header from './Header';
import SummaryCards from './SummaryCards';
import EntryForm from './EntryForm';
import TransactionList from './TransactionList';
import ExpenseChart from './ExpenseChart';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [activeTab, setActiveTab] = useState('transactions');

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      { ...transaction, id: crypto.randomUUID() },
      ...prev,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expenses;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-3">
            <SummaryCards income={income} expenses={expenses} balance={balance} />
          </div>

          <div className="lg:col-span-1">
            <EntryForm onAdd={addTransaction} />
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[500px]">
              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-lg font-bold text-gray-900">Transactions</h2>
                <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-lg">
                  <button
                    onClick={() => setActiveTab('transactions')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'transactions' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                  >
                    List
                  </button>
                  <button
                    onClick={() => setActiveTab('chart')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'chart' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                  >
                    Chart
                  </button>
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                {activeTab === 'transactions' ? (
                  <TransactionList transactions={transactions} onDelete={deleteTransaction} />
                ) : (
                  <ExpenseChart transactions={transactions} />
                )}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
