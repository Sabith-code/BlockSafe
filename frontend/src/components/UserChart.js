import React from 'react';
import { Paper, Typography } from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

const UserChart = ({ users, stats }) => {
  // Prepare data for verification status pie chart
  const verificationData = [
    {
      name: 'Verified',
      value: stats?.verified_users || 0,
      color: '#4caf50'
    },
    {
      name: 'Unverified',
      value: (stats?.total_users || 0) - (stats?.verified_users || 0),
      color: '#ff9800'
    }
  ];

  // Prepare data for user registration trend (last 7 days)
  const getRegistrationTrend = () => {
    const now = new Date();
    const days = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      const usersOnDay = users.filter(user => {
        if (!user.creation_time) return false;
        const userDate = new Date(user.creation_time);
        return userDate.toDateString() === date.toDateString();
      }).length;

      days.push({
        day: dayName,
        users: usersOnDay
      });
    }
    
    return days;
  };

  const registrationTrend = getRegistrationTrend();

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
      {/* Email Verification Status */}
      <Paper className="chart-container">
        <Typography variant="h6" gutterBottom>
          Email Verification Status
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={verificationData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {verificationData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Paper>

      {/* Registration Trend */}
      <Paper className="chart-container">
        <Typography variant="h6" gutterBottom>
          User Registration Trend (Last 7 Days)
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={registrationTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#1976d2" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    </div>
  );
};

export default UserChart;