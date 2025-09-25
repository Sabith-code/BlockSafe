import React, { useEffect, useState, useRef } from 'react';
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

const LeafletMap = ({ users, sosAlerts, zoom, onZoomChange }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [mapCenter, setMapCenter] = useState([40.7589, -73.9851]);
  const [userLocation, setUserLocation] = useState(null);

  // Initialize map
  useEffect(() => {
    if (!mapInstanceRef.current && mapRef.current) {
      // Create map instance
      mapInstanceRef.current = L.map(mapRef.current).setView(mapCenter, zoom);

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstanceRef.current);

      // Add zoom event listener
      if (onZoomChange) {
        mapInstanceRef.current.on('zoomend', () => {
          onZoomChange(mapInstanceRef.current.getZoom());
        });
      }
    }

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const location = [latitude, longitude];
          setUserLocation(location);
          setMapCenter(location);
          
          if (mapInstanceRef.current) {
            mapInstanceRef.current.setView(location, zoom);
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          setMapCenter([40.7589, -73.9851]);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    }
  }, [zoom]);

  // Update markers when data changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => {
      mapInstanceRef.current.removeLayer(marker);
    });
    markersRef.current = [];

    // Mock SOS alerts - positioned relative to user location
    const getMockSosAlertsAroundLocation = (centerLocation) => {
      if (!centerLocation) {
        return [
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
      }
      
      const [lat, lng] = centerLocation;
      
      return [
        {
          id: 1,
          user: 'John Smith',
          location: [lat + (Math.random() - 0.5) * 0.01, lng + (Math.random() - 0.5) * 0.01],
          message: 'Lost in crowded area, need immediate assistance',
          priority: 'high',
          timestamp: Date.now() - 5 * 60 * 1000
        },
        {
          id: 2,
          user: 'Mike Davis',
          location: [lat + (Math.random() - 0.5) * 0.01, lng + (Math.random() - 0.5) * 0.01],
          message: 'Feeling unwell, need medical assistance',
          priority: 'medium',
          timestamp: Date.now() - 10 * 60 * 1000
        }
      ];
    };

    const mockSosAlerts = getMockSosAlertsAroundLocation(userLocation);

    // Add red zones (danger/restricted areas) - positioned relative to user location
    const getRedZonesAroundLocation = (centerLocation) => {
      if (!centerLocation) return [];
      
      const [lat, lng] = centerLocation;
      
      // Generate random offsets around user location (within ~2km radius)
      const generateRandomOffset = () => ({
        lat: (Math.random() - 0.5) * 0.02, // ~1.1km max offset
        lng: (Math.random() - 0.5) * 0.02
      });

      return [
        {
          id: 1,
          name: 'Construction Zone',
          center: [lat + generateRandomOffset().lat, lng + generateRandomOffset().lng],
          radius: 200,
          type: 'construction',
          description: 'Active construction area - avoid this zone'
        },
        {
          id: 2,
          name: 'High Crime Area',
          center: [lat + generateRandomOffset().lat, lng + generateRandomOffset().lng],
          radius: 300,
          type: 'crime',
          description: 'High crime rate reported - use caution'
        },
        {
          id: 3,
          name: 'Protest Zone',
          center: [lat + generateRandomOffset().lat, lng + generateRandomOffset().lng],
          radius: 150,
          type: 'protest',
          description: 'Active protest - area temporarily restricted'
        },
        {
          id: 4,
          name: 'Emergency Zone',
          center: [lat + generateRandomOffset().lat, lng + generateRandomOffset().lng],
          radius: 250,
          type: 'emergency',
          description: 'Emergency services active - avoid area'
        }
      ];
    };

    const redZones = getRedZonesAroundLocation(userLocation || mapCenter);

    // Add red zone circles to map
    redZones.forEach(zone => {
      const circle = L.circle(zone.center, {
        color: '#f44336',
        fillColor: '#f44336',
        fillOpacity: 0.3,
        radius: zone.radius,
        weight: 2
      }).addTo(mapInstanceRef.current);

      // Add popup to red zones
      circle.bindPopup(`
        <div style="color: #f44336;">
          <strong>⚠️ ${zone.name}</strong><br>
          Type: ${zone.type}<br>
          Radius: ${zone.radius}m<br>
          <em>${zone.description}</em>
        </div>
      `);

      markersRef.current.push(circle);

      // Add zone center marker
      const zoneMarker = L.marker(zone.center, {
        icon: L.divIcon({
          html: '<div class="red-zone-center"></div>',
          className: 'red-zone-marker',
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        })
      }).addTo(mapInstanceRef.current);

      zoneMarker.bindPopup(`
        <div style="color: #f44336;">
          <strong>⚠️ RESTRICTED ZONE</strong><br>
          <strong>${zone.name}</strong><br>
          ${zone.description}
        </div>
      `);

      markersRef.current.push(zoneMarker);
    });

    // Add safe zones (green areas) - positioned relative to user location
    const getSafeZonesAroundLocation = (centerLocation) => {
      if (!centerLocation) return [];
      
      const [lat, lng] = centerLocation;
      
      return [
        {
          id: 1,
          name: 'Tourist Information Center',
          center: [lat + (Math.random() - 0.5) * 0.015, lng + (Math.random() - 0.5) * 0.015],
          radius: 100,
          description: 'Safe zone with tourist assistance'
        },
        {
          id: 2,
          name: 'Police Station Area',
          center: [lat + (Math.random() - 0.5) * 0.015, lng + (Math.random() - 0.5) * 0.015],
          radius: 150,
          description: 'High security area - safe for tourists'
        }
      ];
    };

    const safeZones = getSafeZonesAroundLocation(userLocation || mapCenter);

    // Add safe zone circles
    safeZones.forEach(zone => {
      const circle = L.circle(zone.center, {
        color: '#4CAF50',
        fillColor: '#4CAF50',
        fillOpacity: 0.2,
        radius: zone.radius,
        weight: 2
      }).addTo(mapInstanceRef.current);

      circle.bindPopup(`
        <div style="color: #4CAF50;">
          <strong>🛡️ ${zone.name}</strong><br>
          Radius: ${zone.radius}m<br>
          <em>${zone.description}</em>
        </div>
      `);

      markersRef.current.push(circle);
    });

    // Add current location marker
    if (userLocation) {
      const currentLocationMarker = L.marker(userLocation, {
        icon: createCustomIcon('#2196F3', 'current')
      }).addTo(mapInstanceRef.current);
      
      currentLocationMarker.bindPopup(`
        <div>
          <strong>Your Current Location</strong><br>
          Lat: ${userLocation[0].toFixed(6)}<br>
          Lng: ${userLocation[1].toFixed(6)}
        </div>
      `);
      
      markersRef.current.push(currentLocationMarker);
    }

    // Add SOS alert markers
    mockSosAlerts.forEach(alert => {
      const sosMarker = L.marker(alert.location, {
        icon: createCustomIcon('#f44336', 'sos')
      }).addTo(mapInstanceRef.current);
      
      sosMarker.bindPopup(`
        <div>
          <strong style="color: #f44336;">🚨 SOS Alert</strong><br>
          <strong>${alert.user}</strong><br>
          Priority: <span style="color: ${alert.priority === 'high' ? '#f44336' : alert.priority === 'medium' ? '#ff9800' : '#4caf50'}; font-weight: bold; text-transform: uppercase;">
            ${alert.priority}
          </span><br>
          Message: ${alert.message}<br>
          <small>${new Date(alert.timestamp).toLocaleTimeString()}</small>
        </div>
      `);
      
      markersRef.current.push(sosMarker);
    });

    // Add user markers
    if (users.length > 0) {
      const usersWithLocations = users.slice(0, 5).map((user, index) => ({
        ...user,
        location: [
          mapCenter[0] + (Math.random() - 0.5) * 0.1,
          mapCenter[1] + (Math.random() - 0.5) * 0.1
        ]
      }));

      usersWithLocations.forEach((user, index) => {
        const userMarker = L.marker(user.location, {
          icon: createCustomIcon('#4CAF50', 'user')
        }).addTo(mapInstanceRef.current);
        
        userMarker.bindPopup(`
          <div>
            <strong>Active Tourist</strong><br>
            ${user.display_name || user.email || 'Anonymous User'}<br>
            Status: Active<br>
            <small>Last seen: ${user.last_sign_in ? new Date(user.last_sign_in).toLocaleString() : 'Recently'}</small>
          </div>
        `);
        
        markersRef.current.push(userMarker);
      });
    }
  }, [users, sosAlerts, userLocation, mapCenter]);

  // Update zoom when prop changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setZoom(zoom);
    }
  }, [zoom]);

  return (
    <div className="map-container">
      <div 
        ref={mapRef} 
        style={{ height: '100%', width: '100%' }}
        id="map-container"
      />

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
          <span>Red Zones</span>
        </div>
        <div className="legend-item">
          <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#4CAF50' }}></div>
          <span>Safe Zones</span>
        </div>
        <div className="legend-item">
          <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#f44336', border: '1px solid #fff' }}></div>
          <span>Warning Areas</span>
        </div>
      </div>
    </div>
  );
};

export default LeafletMap;