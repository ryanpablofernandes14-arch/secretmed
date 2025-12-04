import React, { useEffect, useRef } from 'react';
import { MedicalCase } from '../types';

interface MapProps {
  cases: MedicalCase[];
}

// Declare Leaflet global since we load it via CDN
declare const L: any;

const Map: React.FC<MapProps> = ({ cases }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      // Initialize map centered on Paraná state (approx center)
      mapInstance.current = L.map(mapRef.current).setView([-24.5, -51.0], 7);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstance.current);
    }

    // Update markers when cases change
    if (mapInstance.current) {
      // Clear existing markers (naive approach for demo)
      mapInstance.current.eachLayer((layer: any) => {
        if (layer instanceof L.Marker) {
          mapInstance.current.removeLayer(layer);
        }
      });

      // Group cases by city to show count
      const cityGroups: Record<string, { lat: number, lng: number, count: number, diseases: Set<string> }> = {};

      cases.forEach(c => {
        if (!cityGroups[c.city]) {
          cityGroups[c.city] = { lat: c.lat, lng: c.lng, count: 0, diseases: new Set() };
        }
        cityGroups[c.city].count++;
        cityGroups[c.city].diseases.add(c.disease);
      });

      Object.entries(cityGroups).forEach(([city, data]) => {
        const marker = L.marker([data.lat, data.lng]).addTo(mapInstance.current);
        const diseasesStr = Array.from(data.diseases).join(', ');
        
        marker.bindPopup(`
          <div style="font-family: sans-serif;">
            <strong style="font-size: 1.1em; color: #1e3d73;">${city}</strong><br/>
            <span style="color: #666;">Casos Ativos:</span> <strong>${data.count}</strong><br/>
            <span style="color: #666;">Doenças:</span> ${diseasesStr}
          </div>
        `);
      });
    }
  }, [cases]);

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md h-full min-h-[500px] relative">
      <div ref={mapRef} className="w-full h-[500px] rounded-lg z-0" />
      <div className="absolute top-6 right-6 bg-white dark:bg-gray-700 p-3 rounded shadow-lg z-[400] text-xs opacity-90">
        <h4 className="font-bold mb-1 text-gray-800 dark:text-white">Legenda</h4>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-gray-600 dark:text-gray-300">Foco de Infecção</span>
        </div>
      </div>
    </div>
  );
};

export default Map;