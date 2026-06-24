import React, { useState } from 'react';

const ExpenseForm = ({ onAddTransaction }) => {
  const [formData, setFormData] = useState({
    type: 'expense',
    category: 'food',
    description: '',
    amount: ''
  });

  const categories = {
    expense: ['food', 'transport', 'shopping', 'entertainment', 'utilities', 'other'],
    income: ['salary', 'freelance', 'investment', 'other']
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount && formData.description) {
      onAddTransaction({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setFormData({
        type: 'expense',
        category: 'food',
        description: '',
        amount: ''
      });
    }
  };

  return (
    <div className="expense-form">
      <h3>Add Transaction</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Type:</label>
          <select 
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value, category: categories[e.target.value][0]})}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="form-group">
          <label>Category:</label>
          <select 
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            {categories[formData.type].map(cat => (
              <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Description:</label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="Enter description"
            required
          />
        </div>

        <div className="form-group">
          <label>Amount:</label>
          <input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            placeholder="Enter amount"
            step="0.01"
            min="0"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
