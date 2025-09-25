import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import LeafletMap from './components/LeafletMap';
import TouristDetailsPanel from './components/TouristDetailsPanel';
import { userService } from './services/api';
import './TouristSafety.css';

function App() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [zoom, setZoom] = useState(12);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch users and stats in parallel
      const [usersResponse, statsResponse] = await Promise.all([
        userService.getAllUsers(),
        userService.getUserStats()
      ]);

      if (usersResponse.success) {
        setUsers(usersResponse.data);
      } else {
        console.warn('Failed to fetch users:', usersResponse.error);
        // Use mock data for demo
        setUsers([
          { uid: '1', email: 'tourist1@example.com', display_name: 'John Smith', email_verified: true },
          { uid: '2', email: 'tourist2@example.com', display_name: 'Mike Davis', email_verified: false },
          { uid: '3', email: 'tourist3@example.com', display_name: 'Sarah Johnson', email_verified: true },
          { uid: '4', email: 'tourist4@example.com', display_name: 'Emma Wilson', email_verified: true },
          { uid: '5', email: 'tourist5@example.com', display_name: 'David Brown', email_verified: false }
        ]);
      }

      if (statsResponse.success) {
        setStats(statsResponse.data);
      } else {
        console.warn('Failed to fetch stats:', statsResponse.error);
        // Use mock stats for demo
        setStats({
          total_users: 5,
          verified_users: 3,
          active_users: 5,
          recent_users: 2
        });
      }

      setLastUpdated(Date.now());

    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.message || 'Failed to fetch data');
      
      // Use mock data for demo when API fails
      setUsers([
        { uid: '1', email: 'tourist1@example.com', display_name: 'John Smith', email_verified: true },
        { uid: '2', email: 'tourist2@example.com', display_name: 'Mike Davis', email_verified: false },
        { uid: '3', email: 'tourist3@example.com', display_name: 'Sarah Johnson', email_verified: true },
        { uid: '4', email: 'tourist4@example.com', display_name: 'Emma Wilson', email_verified: true },
        { uid: '5', email: 'tourist5@example.com', display_name: 'David Brown', email_verified: false }
      ]);
      setStats({
        total_users: 5,
        verified_users: 3,
        active_users: 5,
        recent_users: 2
      });
      setLastUpdated(Date.now());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Set up auto-refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (navId) => {
    setActiveNav(navId);
  };

  const handleZoomChange = (newZoom) => {
    setZoom(newZoom);
  };

  const handleRefresh = () => {
    fetchData();
  };

  if (loading && !users.length) {
    return (
      <div className="loading-overlay">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar
        users={users}
        stats={stats}
        sosAlerts={[]} // Will be populated with real SOS data
        onNavClick={handleNavClick}
        activeNav={activeNav}
      />
      
      <div className="main-content">
        <TopBar
          zoom={zoom}
          onZoomChange={handleZoomChange}
          onRefresh={handleRefresh}
          lastUpdated={lastUpdated}
        />
        
        <LeafletMap
          users={users}
          sosAlerts={[]} // Will be populated with real SOS data
          zoom={zoom}
          onZoomChange={handleZoomChange}
        />
      </div>

      <div className="right-sidebar">
        <TouristDetailsPanel users={users} />
      </div>

      {error && (
        <div className="error-message">
          Connection to server failed. Showing demo data.
        </div>
      )}
    </div>
  );
}

export default App;