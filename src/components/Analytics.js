import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Analytics = ({ transactions, income, expenses }) => {
  // Category-wise expense data
  const getCategoryData = () => {
    const expenseCategories = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(transaction => {
        expenseCategories[transaction.category] = 
          (expenseCategories[transaction.category] || 0) + transaction.amount;
      });

    return Object.entries(expenseCategories).map(([name, value]) => ({
      name,
      value
    }));
  };

  // Income vs Expense data
  const incomeExpenseData = [
    { name: 'Income', value: income },
    { name: 'Expenses', value: expenses }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  const categoryData = getCategoryData();

  return (
    <div className="analytics-container">
      <div className="chart-grid">
        <div className="chart-card">
          <h3>Income vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={incomeExpenseData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {incomeExpenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`$${value.toFixed(2)}`, 'Amount']} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {categoryData.length > 0 && (
          <div className="chart-card">
            <h3>Expense by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={categoryData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toFixed(2)}`, 'Amount']} />
                <Bar dataKey="value" fill="#8884d8">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="category-summary">
        <h3>Category Summary</h3>
        <div className="summary-grid">
          {categoryData.map((item, index) => (
            <div key={item.name} className="summary-item" style={{borderLeft: `4px solid ${COLORS[index % COLORS.length]}`}}>
              <span className="category-name">{item.name}</span>
              <span className="category-amount">${item.value.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
