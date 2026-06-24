import React from 'react';

const ExpenseList = ({ transactions, onDeleteTransaction }) => {
  const getCategoryIcon = (category) => {
    const icons = {
      food: '🍽️',
      transport: '🚗',
      shopping: '🛍️',
      entertainment: '🎬',
      utilities: '💡',
      salary: '💼',
      freelance: '💻',
      investment: '📈'
    };
    return icons[category] || '📝';
  };

  const getTypeColor = (type) => {
    return type === 'income' ? '#10b981' : '#ef4444';
  };

  return (
    <div className="expense-list">
      {transactions.length === 0 ? (
        <p className="no-transactions">No transactions yet</p>
      ) : (
        transactions
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .map(transaction => (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-icon">
                {getCategoryIcon(transaction.category)}
              </div>
              <div className="transaction-details">
                <div className="transaction-header">
                  <h4>{transaction.description}</h4>
                  <span 
                    className="transaction-amount"
                    style={{color: getTypeColor(transaction.type)}}
                  >
                    {transaction.type === 'expense' ? '-' : '+'}${transaction.amount.toFixed(2)}
                  </span>
                </div>
                <div className="transaction-meta">
                  <span className="transaction-category">{transaction.category}</span>
                  <span className="transaction-date">{transaction.date}</span>
                </div>
              </div>
              <button 
                className="delete-btn"
                onClick={() => onDeleteTransaction(transaction.id)}
              >
                🗑️
              </button>
            </div>
          ))
      )}
    </div>
  );
};

export default ExpenseList;
