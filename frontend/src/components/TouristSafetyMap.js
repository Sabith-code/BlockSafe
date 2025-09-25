import React, { useEffect, useState, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different user types
const createCustomIcon = (color, iconType = 'user') => {
  const svgIcon = `
    <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.5 0C5.6 0 0 5.6 0 12.5C0 19.4 12.5 41 12.5 41S25 19.4 25 12.5C25 5.6 19.4 0 12.5 0Z" fill="${color}"/>
      <circle cx="12.5" cy="12.5" r="7" fill="white"/>
      <text x="12.5" y="17" text-anchor="middle" fill="${color}" font-size="10" font-weight="bold">
        ${iconType === 'sos' ? '!' : iconType === 'current' ? '●' : '👤'}
      </text>
    </svg>
  `;
  
  return L.divIcon({
    html: svgIcon,
    className: 'custom-marker',
    iconSize: [25, 41],
    iconAnchor: [12.5, 41],
    popupAnchor: [0, -41]
  });
};

const TouristSafetyMap = ({ users, sosAlerts, zoom, onZoomChange }) => {
  const [mapCenter, setMapCenter] = useState([40.7589, -73.9851]); // Default to NYC
  const [userLocation, setUserLocation] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef(null);

  // Stable reference for map creation callback
  const onMapCreated = useCallback((map) => {
    mapRef.current = map;
    setMapReady(true);
    
    if (onZoomChange) {
      map.on('zoomend', () => {
        onZoomChange(map.getZoom());
      });
    }
  }, [onZoomChange]);

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const location = [latitude, longitude];
          setUserLocation(location);
          setMapCenter(location);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Fallback to NYC coordinates
          setMapCenter([40.7589, -73.9851]);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    }
  }, []);

  // Update map view when zoom or location changes
  useEffect(() => {
    if (mapRef.current && mapReady && userLocation) {
      mapRef.current.setView(userLocation, zoom);
    }
  }, [zoom, userLocation, mapReady]);

  // Mock SOS alerts data if not provided
  const mockSosAlerts = sosAlerts || [
    {
      id: 1,
      user: 'John Smith',
      location: [40.7589, -73.9851],
      message: 'Lost in crowded area, need immediate assistance',
      priority: 'high',
      timestamp: Date.now() - 5 * 60 * 1000
    },
    {
      id: 2,
      user: 'Mike Davis',
      location: [40.7505, -73.9934],
      message: 'Feeling unwell, need medical assistance',
      priority: 'medium',
      timestamp: Date.now() - 10 * 60 * 1000
    }
  ];

  // Generate user locations (stable references)
  const usersWithLocations = React.useMemo(() => {
    if (users.length === 0) return [];
    
    return users.slice(0, 5).map((user, index) => ({
      ...user,
      location: [
        mapCenter[0] + (Math.random() - 0.5) * 0.1,
        mapCenter[1] + (Math.random() - 0.5) * 0.1
      ],
      status: Math.random() > 0.7 ? 'sos' : 'active'
    }));
  }, [users, mapCenter]);

  return (
    <div className="map-container">
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        whenCreated={onMapCreated}
      >        
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Current user location */}
        {userLocation && (
          <Marker 
            position={userLocation} 
            icon={createCustomIcon('#2196F3', 'current')}
          >
            <Popup>
              <div>
                <strong>Your Current Location</strong>
                <br />
                Lat: {userLocation[0].toFixed(6)}
                <br />
                Lng: {userLocation[1].toFixed(6)}
              </div>
            </Popup>
          </Marker>
        )}

        {/* SOS Alert markers */}
        {mockSosAlerts.map((alert) => (
          <Marker
            key={`sos-${alert.id}`}
            position={alert.location}
            icon={createCustomIcon('#f44336', 'sos')}
          >
            <Popup>
              <div>
                <strong style={{ color: '#f44336' }}>🚨 SOS Alert</strong>
                <br />
                <strong>{alert.user}</strong>
                <br />
                Priority: <span style={{ 
                  color: alert.priority === 'high' ? '#f44336' : 
                        alert.priority === 'medium' ? '#ff9800' : '#4caf50',
                  fontWeight: 'bold',
                  textTransform: 'uppercase'
                }}>
                  {alert.priority}
                </span>
                <br />
                Message: {alert.message}
                <br />
                <small>
                  {new Date(alert.timestamp).toLocaleTimeString()}
                </small>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Active user markers */}
        {usersWithLocations
          .filter(user => user.status !== 'sos')
          .map((user, index) => (
            <Marker
              key={`user-${user.uid || index}`}
              position={user.location}
              icon={createCustomIcon('#4CAF50', 'user')}
            >
              <Popup>
                <div>
                  <strong>Active Tourist</strong>
                  <br />
                  {user.display_name || user.email || 'Anonymous User'}
                  <br />
                  Status: Active
                  <br />
                  <small>
                    Last seen: {user.last_sign_in ? 
                      new Date(user.last_sign_in).toLocaleString() : 
                      'Recently'
                    }
                  </small>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>

      {/* Map Legend */}
      <div className="map-legend">
        <div className="legend-title">Legend</div>
        <div className="legend-item">
          <div className="legend-color active"></div>
          <span>Active Tourist</span>
        </div>
        <div className="legend-item">
          <div className="legend-color sos"></div>
          <span>SOS Alert</span>
        </div>
        <div className="legend-item">
          <div className="legend-color safe"></div>
          <span>Your Location</span>
        </div>
        <div className="legend-item">
          <div className="legend-color restricted"></div>
          <span>Geo-fences</span>
        </div>
      </div>
    </div>
  );
};

export default TouristSafetyMap;