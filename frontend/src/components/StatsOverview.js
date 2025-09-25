import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import {
  People,
  VerifiedUser,
  PersonAdd,
  TrendingUp
} from '@mui/icons-material';

const StatCard = ({ title, value, icon: Icon, color = '#1976d2', subtitle }) => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              p: 1,
              borderRadius: 1,
              backgroundColor: `${color}15`,
              color: color,
              mr: 2
            }}
          >
            <Icon />
          </Box>
          <Typography color="textSecondary" gutterBottom variant="h6" component="div">
            {title}
          </Typography>
        </Box>
        <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
          {value}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="textSecondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

const StatsOverview = ({ stats, loading }) => {
  const formatPercentage = (value) => {
    return `${Math.round(value)}%`;
  };

  const statCards = [
    {
      title: 'Total Users',
      value: loading ? '...' : stats?.total_users || 0,
      icon: People,
      color: '#1976d2',
      subtitle: 'Registered users'
    },
    {
      title: 'Verified Users',
      value: loading ? '...' : stats?.verified_users || 0,
      icon: VerifiedUser,
      color: '#4caf50',
      subtitle: `${loading ? '...' : formatPercentage(stats?.verification_rate || 0)} verification rate`
    },
    {
      title: 'Active Users',
      value: loading ? '...' : stats?.active_users || 0,
      icon: TrendingUp,
      color: '#ff9800',
      subtitle: 'Non-disabled accounts'
    },
    {
      title: 'Recent Signups',
      value: loading ? '...' : stats?.recent_users || 0,
      icon: PersonAdd,
      color: '#9c27b0',
      subtitle: 'Last 30 days'
    }
  ];

  return (
    <div className="stats-grid">
      {statCards.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default StatsOverview;