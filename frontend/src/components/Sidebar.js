import React from 'react';
import {
  Dashboard as DashboardIcon,
  Warning as WarningIcon,
  LocationOn as LocationIcon,
  Settings as SettingsIcon,
  ExitToApp as ExitIcon,
  Phone as PhoneIcon,
  MyLocation as MyLocationIcon
} from '@mui/icons-material';

const Sidebar = ({ users, stats, sosAlerts, onNavClick, activeNav = 'dashboard' }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'alerts', label: 'SOS Alerts', icon: WarningIcon },
    { id: 'geofences', label: 'Geo-Fences', icon: LocationIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon }
  ];

  // Mock SOS alerts if not provided
  const mockSosAlerts = sosAlerts || [
    {
      id: 1,
      user: 'John Smith',
      location: 'Times Square, New York, NY',
      message: 'Lost in crowded area, need immediate assistance',
      priority: 'high',
      timestamp: Date.now() - 5 * 60 * 1000,
      userId: 'user1'
    },
    {
      id: 2,
      user: 'Mike Davis',
      location: 'Empire State Building, New York, NY',
      message: 'Feeling unwell, need medical assistance',
      priority: 'medium',
      timestamp: Date.now() - 10 * 60 * 1000,
      userId: 'user2'
    },
    {
      id: 3,
      user: 'Sarah Johnson',
      location: 'Central Park, New York, NY',
      message: 'Lost my group, please help locate',
      priority: 'low',
      timestamp: Date.now() - 15 * 60 * 1000,
      userId: 'user3'
    }
  ];

  const formatTimeAgo = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    return `${days} days ago`;
  };

  const handleCall = (userId) => {
    console.log(`Calling user ${userId}`);
    // In a real app, this would initiate a call
  };

  const handleLocate = (userId) => {
    console.log(`Locating user ${userId}`);
    // In a real app, this would focus on the user's location on the map
  };

  return (
    <div className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <div className="logo-section">
          <div className="logo">🛡️</div>
          <div className="app-title">Tourist Safety</div>
        </div>
        <div className="dashboard-subtitle">Dashboard</div>
      </div>

      {/* Navigation */}
      <div className="nav-menu">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => onNavClick && onNavClick(item.id)}
            >
              <IconComponent className="nav-item-icon" />
              {item.label}
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="sidebar-stats">
        <div className="stats-grid-sidebar">
          <div className="stat-card-small">
            <div className="stat-number">{stats?.active_users || users.length || 5}</div>
            <div className="stat-label">Active Tourists</div>
          </div>
          <div className="stat-card-small">
            <div className="stat-number">{mockSosAlerts.length}</div>
            <div className="stat-label">SOS Alerts</div>
          </div>
          <div className="stat-card-small">
            <div className="stat-number">3</div>
            <div className="stat-label">Geo-fences</div>
          </div>
          <div className="stat-card-small">
            <div className="stat-number">12</div>
            <div className="stat-label">Zoom Level</div>
          </div>
        </div>

        {/* SOS Alerts */}
        <div className="sos-alerts">
          <div className="sos-header">
            <div className="sos-title">
              <WarningIcon />
              SOS Alerts
            </div>
            <div className="sos-count">{mockSosAlerts.length}</div>
          </div>

          {mockSosAlerts.map((alert) => (
            <div key={alert.id} className="sos-alert-item">
              <div className="sos-user-info">
                <div className="sos-user-name">{alert.user}</div>
                <div className={`sos-priority ${alert.priority}`}>
                  {alert.priority}
                </div>
              </div>
              <div className="sos-location">
                📍 {alert.location}
              </div>
              <div className="sos-time">
                🕒 {formatTimeAgo(alert.timestamp)}
              </div>
              <div className="sos-message">
                "{alert.message}"
              </div>
              <div className="sos-actions">
                <button 
                  className="sos-btn call"
                  onClick={() => handleCall(alert.userId)}
                >
                  <PhoneIcon style={{ fontSize: 12 }} /> Call
                </button>
                <button 
                  className="sos-btn locate"
                  onClick={() => handleLocate(alert.userId)}
                >
                  <MyLocationIcon style={{ fontSize: 12 }} /> Locate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User Profile */}
      <div className="user-profile">
        <div className="profile-info">
          <div className="profile-avatar">A</div>
          <div className="profile-details">
            <h4>Authority Admin</h4>
            <p>admin@touristsafety.com</p>
          </div>
        </div>
        <button className="sign-out-btn">
          <ExitIcon />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;