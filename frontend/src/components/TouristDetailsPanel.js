import React, { useState } from 'react';

const TouristDetailsPanel = ({ users = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter users based on search term
  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get user status based on last seen
  const getUserStatus = (user) => {
    if (user.emergencyActive) return 'sos';
    if (user.lastSeen) {
      const lastSeen = new Date(user.lastSeen);
      const now = new Date();
      const diffMinutes = (now - lastSeen) / (1000 * 60);
      return diffMinutes < 5 ? 'online' : 'offline';
    }
    return 'offline';
  };

  // Format time ago
  const getTimeAgo = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const now = new Date();
    const time = new Date(timestamp);
    const diffMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  // Get user initials for avatar
  const getInitials = (name) => {
    if (!name) return '?';
    const names = name.split(' ');
    return names.length > 1 
      ? names[0][0] + names[1][0] 
      : names[0][0] + (names[0][1] || '');
  };

  // Handle action buttons
  const handleLocate = (user) => {
    console.log('Locate user:', user.name);
    // Here you would zoom to user location on map
  };

  const handleCall = (user) => {
    console.log('Call user:', user.name);
    // Here you would initiate call or show contact options
  };

  const handleMessage = (user) => {
    console.log('Message user:', user.name);
    // Here you would open messaging interface
  };

  return (
    <div className="tourist-details-panel">
      <div className="tourist-details-header">
        <h3 className="tourist-details-title">Tourist Details</h3>
        <p className="tourist-count">{filteredUsers.length} active tourists</p>
      </div>

      <div className="tourist-search">
        <input
          type="text"
          className="search-input"
          placeholder="Search tourists..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="tourist-list">
        {filteredUsers.length === 0 ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#B0BEC5' }}>
            {searchTerm ? 'No tourists match your search' : 'No tourists found'}
          </div>
        ) : (
          filteredUsers.map((user, index) => {
            const status = getUserStatus(user);
            return (
              <div key={user.id || index} className={`tourist-item ${status}`}>
                <div className="tourist-header">
                  <div className="tourist-avatar">
                    {getInitials(user.name || 'Tourist')}
                  </div>
                  <div className="tourist-info">
                    <div className="tourist-name">{user.name || 'Unknown Tourist'}</div>
                    <div className="tourist-email">{user.email || 'No email'}</div>
                    
                    <div className="tourist-status">
                      <div className={`status-indicator ${status}`}></div>
                      <span className="status-text">
                        {status === 'sos' ? 'SOS ACTIVE' : 
                         status === 'online' ? 'Online' : 'Offline'}
                      </span>
                      {user.verified && (
                        <span className="verification-badge">✓ Verified</span>
                      )}
                      {user.verified === false && (
                        <span className="unverified-badge">Unverified</span>
                      )}
                    </div>

                    {user.location && (
                      <div className="tourist-location">
                        📍 {user.location}
                      </div>
                    )}

                    <div className="tourist-meta">
                      <span className="tourist-time">
                        {getTimeAgo(user.lastSeen)}
                      </span>
                      <div className="tourist-actions">
                        <button 
                          className="action-btn locate"
                          onClick={() => handleLocate(user)}
                          title="Locate on map"
                        >
                          📍
                        </button>
                        <button 
                          className="action-btn call"
                          onClick={() => handleCall(user)}
                          title="Call tourist"
                        >
                          📞
                        </button>
                        <button 
                          className="action-btn message"
                          onClick={() => handleMessage(user)}
                          title="Send message"
                        >
                          💬
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TouristDetailsPanel;