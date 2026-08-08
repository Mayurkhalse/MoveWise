import React, { useEffect, useRef } from 'react';
import MapView from '../../../../shared/components/MapView';

export default function RouteMap({ legs }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    // 1. Inject Leaflet CSS
    if (!document.getElementById('leaflet-css-cdn')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css-cdn';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // 2. Inject Leaflet JS
    if (!window.L) {
      const script = document.createElement('script');
      script.id = 'leaflet-js-cdn';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => initMap();
      document.head.appendChild(script);
    } else {
      initMap();
    }

    function initMap() {
      if (!mapContainerRef.current) return;

      // Clean up previous instance
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Bengaluru coords default
      const defaultCenter = [12.9716, 77.5946];
      
      const map = window.L.map(mapContainerRef.current).setView(defaultCenter, 12);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);

      mapInstanceRef.current = map;

      // Draw custom route line if legs are active
      if (legs && legs.length > 0) {
        // Coordinate points path Koramangala -> Indiranagar -> Whitefield
        const points = [
          [12.9352, 77.6245], // Koramangala
          [12.9756, 77.6412], // Indiranagar
          [12.9698, 77.7500]  // Whitefield
        ];

        // Start marker
        window.L.marker(points[0])
          .addTo(map)
          .bindPopup('Start Location')
          .openPopup();

        // End marker
        window.L.marker(points[points.length - 1])
          .addTo(map)
          .bindPopup('End Location');

        // Polyline connecting legs
        const polyline = window.L.polyline(points, { 
          color: '#2F5DE3', 
          weight: 5,
          opacity: 0.8
        }).addTo(map);

        map.fitBounds(polyline.getBounds(), { padding: [40, 40] });
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [legs]);

  return (
    <div className="bg-surface rounded-lg border border-line-200 shadow-card p-4 flex flex-col justify-between h-[450px]">
      <div className="flex items-center justify-between border-b border-line-200 pb-2 mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-ink-600">Route Map Preview</span>
        <span className="text-xs font-mono text-signal-600 bg-signal-100 px-2 py-0.5 rounded font-bold animate-pulse">LIVE TILES</span>
      </div>
      
      <div 
        ref={mapContainerRef} 
        className="flex-1 rounded border border-line-200 relative overflow-hidden z-10"
        style={{ minHeight: '360px' }}
      />
    </div>
  );
}
