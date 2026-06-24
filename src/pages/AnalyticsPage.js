import React from 'react';
import Analytics from '../components/Analytics';

const AnalyticsPage = ({ transactions, income, expenses }) => {
  return (
    <div className="analytics-page">
      <h2>📊 Analytics Dashboard</h2>
      <Analytics transactions={transactions} income={income} expenses={expenses} />
    </div>
  );
};

export default AnalyticsPage;
