import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AnalyticsPage from './pages/AnalyticsPage';
import Header from './components/Header';
import './styles/App.css';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [balance, setBalance] = useState(0);
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState(0);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
    calculateTotals();
  }, [transactions]);

  const calculateTotals = () => {
    const incomeTotal = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expenseTotal = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    setIncome(incomeTotal);
    setExpenses(expenseTotal);
    setBalance(incomeTotal - expenseTotal);
  };

  const addTransaction = (transaction) => {
    setTransactions([...transactions, {
      id: Date.now(),
      ...transaction,
      date: new Date().toISOString().split('T')[0]
    }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <Router>
      <div className="app">
        <Header />
        <nav className="navigation">
          <Link to="/" className="nav-link">Dashboard</Link>
          <Link to="/analytics" className="nav-link">Analytics</Link>
        </nav>
        
        <Routes>
          <Route path="/" element={
            <Dashboard 
              transactions={transactions}
              balance={balance}
              income={income}
              expenses={expenses}
              onAddTransaction={addTransaction}
              onDeleteTransaction={deleteTransaction}
            />
          } />
          <Route path="/analytics" element={
            <AnalyticsPage 
              transactions={transactions}
              income={income}
              expenses={expenses}
            />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
