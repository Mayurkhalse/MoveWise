import React, { useEffect, useRef } from 'react';
import MapView from '../../../../shared/components/MapView';
import { MapPin, Navigation } from 'lucide-react';

export default function RouteMap({ legs, isFreight = false }) {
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

      // Bengaluru coordinates default
      const defaultCenter = [12.9716, 77.5946];
      
      const map = window.L.map(mapContainerRef.current, {
        zoomControl: false
      }).setView(defaultCenter, 12);

      window.L.control.zoom({ position: 'topright' }).addTo(map);

      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
      }).addTo(map);

      mapInstanceRef.current = map;

      // Draw custom route line if legs are active
      if (legs && legs.length > 0) {
        const points = [
          [12.9352, 77.6245], // Koramangala
          [12.9756, 77.6412], // Indiranagar
          [12.9698, 77.7500]  // Whitefield
        ];

        // Create custom DivIcons
        const startHtml = `<div style="background:#2563EB; width:32px; height:32px; border-radius:50%; border:3px solid white; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold; box-shadow:0 4px 12px rgba(37,99,235,0.4);">📍</div>`;
        const startIcon = window.L.divIcon({ html: startHtml, className: 'custom-map-icon', iconSize: [32, 32] });

        const endHtml = `<div style="background:#059669; width:32px; height:32px; border-radius:50%; border:3px solid white; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold; box-shadow:0 4px 12px rgba(5,150,105,0.4);">🎯</div>`;
        const endIcon = window.L.divIcon({ html: endHtml, className: 'custom-map-icon', iconSize: [32, 32] });

        const hubHtml = `<div style="background:#8B5CF6; width:28px; height:28px; border-radius:50%; border:3px solid white; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold; box-shadow:0 4px 10px rgba(139,92,246,0.3);">🚇</div>`;
        const hubIcon = window.L.divIcon({ html: hubHtml, className: 'custom-map-icon', iconSize: [28, 28] });

        // Start marker
        window.L.marker(points[0], { icon: startIcon })
          .addTo(map)
          .bindPopup(`<b>Origin Station</b><br/>${legs[0]?.startLoc || 'Koramangala'}`)
          .openPopup();

        // Intermediate transfer hub
        window.L.marker(points[1], { icon: hubIcon })
          .addTo(map)
          .bindPopup(`<b>Multi-Modal Transfer Hub</b><br/>Indiranagar Station`);

        // End marker
        window.L.marker(points[points.length - 1], { icon: endIcon })
          .addTo(map)
          .bindPopup(`<b>Final Destination</b><br/>${legs[legs.length - 1]?.endLoc || 'Whitefield'}`);

        // Polyline connecting legs
        const polyline = window.L.polyline(points, { 
          color: isFreight ? '#0D9488' : '#2563EB', 
          weight: 6,
          opacity: 0.85,
          dashArray: isFreight ? '10, 10' : null
        }).addTo(map);

        map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [legs, isFreight]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-4 flex flex-col justify-between h-[500px]">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-2">
        <div className="flex items-center gap-2">
          <Navigation className={`w-4 h-4 ${isFreight ? 'text-teal-600' : 'text-blue-600'}`} />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
            {isFreight ? 'Freight Empty-Leg Corridor' : 'Multi-Modal Dynamic Route'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            LIVE TILES
          </span>
        </div>
      </div>
      
      <div 
        ref={mapContainerRef} 
        className="flex-1 rounded-xl border border-slate-200/70 relative overflow-hidden z-10"
        style={{ minHeight: '400px' }}
      />
    </div>
  );
}
