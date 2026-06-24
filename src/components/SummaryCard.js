import React from 'react';

const SummaryCard = ({ title, amount, type }) => {
  const getCardStyle = () => {
    switch(type) {
      case 'income': return { backgroundColor: '#dcfce7', borderLeft: '4px solid #10b981' };
      case 'expense': return { backgroundColor: '#fee2e2', borderLeft: '4px solid #ef4444' };
      default: return { backgroundColor: '#dbeafe', borderLeft: '4px solid #3b82f6' };
    }
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="summary-card" style={getCardStyle()}>
      <h3>{title}</h3>
      <p className="amount">{formatAmount(amount)}</p>
    </div>
  );
};

export default SummaryCard;
