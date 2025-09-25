import React from 'react';
import {
  Search as SearchIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';

const TopBar = ({ zoom, onZoomChange, onRefresh, lastUpdated }) => {
  const handleZoomIn = () => {
    if (zoom < 18) {
      onZoomChange(zoom + 1);
    }
  };

  const handleZoomOut = () => {
    if (zoom > 3) {
      onZoomChange(zoom - 1);
    }
  };

  const formatLastUpdated = (timestamp) => {
    if (!timestamp) return 'Never';
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="top-bar">
      <div className="top-bar-left">
        <h2>Dashboard</h2>
        <div className="last-updated">
          Last updated: {formatLastUpdated(lastUpdated)}
        </div>
      </div>

      <div className="top-bar-center">
        <div className="demo-badge">Live Demo</div>
        <div className="map-controls">
          <button 
            className="map-control-btn"
            onClick={handleZoomOut}
            disabled={zoom <= 3}
            title="Zoom Out"
          >
            <ZoomOutIcon />
          </button>
          <div className="zoom-control">
            <SearchIcon />
            Zoom: {zoom}
          </div>
          <button 
            className="map-control-btn"
            onClick={handleZoomIn}
            disabled={zoom >= 18}
            title="Zoom In"
          >
            <ZoomInIcon />
          </button>
          <button 
            className="map-control-btn refresh-btn"
            onClick={onRefresh}
            title="Refresh Data"
          >
            <RefreshIcon />
          </button>
        </div>
      </div>

      <div className="top-bar-right">
        {/* Future: Search functionality, user menu, etc. */}
      </div>
    </div>
  );
};

export default TopBar;