import React, { useState } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import SummaryCard from '../components/SummaryCard';

const Dashboard = ({ transactions, balance, income, expenses, onAddTransaction, onDeleteTransaction }) => {
  const [filter, setFilter] = useState('all');

  const filteredTransactions = transactions.filter(transaction => {
    if (filter === 'all') return true;
    return transaction.type === filter;
  });

  return (
    <div className="dashboard">
      <div className="summary-section">
        <SummaryCard title="Total Balance" amount={balance} type="balance" />
        <SummaryCard title="Total Income" amount={income} type="income" />
        <SummaryCard title="Total Expenses" amount={expenses} type="expense" />
      </div>

      <div className="main-content">
        <div className="left-panel">
          <ExpenseForm onAddTransaction={onAddTransaction} />
        </div>
        
        <div className="right-panel">
          <div className="transactions-header">
            <h2>Recent Transactions</h2>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expenses</option>
            </select>
          </div>
          <ExpenseList 
            transactions={filteredTransactions} 
            onDeleteTransaction={onDeleteTransaction}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
