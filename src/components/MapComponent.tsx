"use client";

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Data untuk 3 provinsi terdampak
const provinsiData = [
  {
    id: 'aceh',
    name: 'ACEH',
    lat: 4.695135,
    lng: 96.749397,
    data: {
      meninggal: 377,
      hilang: 0,
      lukaBerat: 18,
      lukaRingan: 5,
      pengungsi: 454977
    }
  },
  {
    id: 'sumut',
    name: 'SUMATERA UTARA',
    lat: 2.115320,
    lng: 99.545990,
    data: {
      meninggal: 116,
      hilang: 0,
      lukaBerat: 67,
      lukaRingan: 1451,
      pengungsi: 22243
    }
  },
  {
    id: 'sumbar',
    name: 'SUMATERA BARAT',
    lat: -0.953080,
    lng: 100.357430,
    data: {
      meninggal: 32,
      hilang: 0,
      lukaBerat: 41,
      lukaRingan: 703,
      pengungsi: 6755
    }
  }
];

// Fix Leaflet default marker icon issue with Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom icon untuk provinsi terdampak
const createCustomIcon = (color: string) => L.divIcon({
  className: 'custom-marker',
  html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -15]
});

// Component untuk fit bounds
function FitBounds() {
  const map = useMap();

  useEffect(() => {
    const bounds = L.latLngBounds(
      provinsiData.map(p => [p.lat, p.lng])
    );
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [map]);

  return null;
}

// Komponen GeoJSON Layer
function GeoJSONLayer({ geoJsonData }: { geoJsonData: any }) {
  // Style untuk setiap provinsi
  const style = (feature: any) => {
    const isTerdampak = feature.properties.terdampak;
    return {
      fillColor: feature.properties.color,
      weight: 2,
      opacity: 1,
      color: isTerdampak ? '#ffffff' : '#cccccc',
      dashArray: isTerdampak ? '' : '3',
      fillOpacity: isTerdampak ? 0.5 : 0.2
    };
  };

  // Event handler
  const onEachFeature = (feature: any, layer: any) => {
    layer.on({
      mouseover: (e: any) => {
        const layer = e.target;
        if (feature.properties.terdampak) {
          layer.setStyle({
            weight: 3,
            fillOpacity: 0.7
          });
        }
      },
      mouseout: (e: any) => {
        const layer = e.target;
        if (feature.properties.terdampak) {
          layer.setStyle({
            weight: 2,
            fillOpacity: 0.5
          });
        }
      }
    });

    // Tooltip untuk semua provinsi
    layer.bindTooltip(feature.properties.name, {
      permanent: false,
      direction: 'center',
      className: 'province-tooltip'
    });
  };

  return <GeoJSON data={geoJsonData} style={style} onEachFeature={onEachFeature} />;
}

export default function MapComponent() {
  const [geoJsonData, setGeoJsonData] = useState(null);

  // Load GeoJSON
  useEffect(() => {
    fetch('/geojson/indonesia-provinsi.json')
      .then(response => response.json())
      .then(data => setGeoJsonData(data))
      .catch(error => console.error('Error loading GeoJSON:', error));
  }, []);

  return (
    <div className="relative w-full h-[500px] rounded-lg overflow-hidden border-2 border-gray-200">
      <MapContainer
        center={[1.0, 98.0]}
        zoom={6}
        style={{ height: '100%', width: '100%', zIndex: 1 }}
        scrollWheelZoom={true}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* GeoJSON Layer untuk polygon provinsi */}
        {geoJsonData && <GeoJSONLayer geoJsonData={geoJsonData} />}

        <FitBounds />

        {/* Marker untuk 3 provinsi terdampak */}
        {provinsiData.map((provinsi, index) => {
          const colors = ['#EF4444', '#F59E0B', '#10B981']; // Merah, Orange, Hijau
          return (
            <Marker
              key={index}
              position={[provinsi.lat, provinsi.lng]}
              icon={createCustomIcon(colors[index])}
            >
              <Popup className="custom-popup" maxWidth={300}>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-primary mb-3 border-b-2 border-primary pb-2">
                    {provinsi.name}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-sm font-semibold text-gray-700">Meninggal:</span>
                      <span className="text-sm font-bold text-red-600">{provinsi.data.meninggal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-sm font-semibold text-gray-700">Hilang:</span>
                      <span className="text-sm font-bold text-gray-600">{provinsi.data.hilang.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-sm font-semibold text-gray-700">Luka Berat:</span>
                      <span className="text-sm font-bold text-orange-600">{provinsi.data.lukaBerat.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-sm font-semibold text-gray-700">Luka Ringan:</span>
                      <span className="text-sm font-bold text-yellow-600">{provinsi.data.lukaRingan.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 bg-primary/5 px-3 rounded mt-2">
                      <span className="text-sm font-semibold text-gray-700">Pengungsi:</span>
                      <span className="text-sm font-bold text-primary">{provinsi.data.pengungsi.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-lg border border-gray-300 z-[500]">
        <h4 className="text-xs font-bold text-gray-800 mb-2">KETERANGAN</h4>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded border border-white"></div>
            <span className="text-xs text-gray-700">Aceh</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded border border-white"></div>
            <span className="text-xs text-gray-700">Sumut</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded border border-white"></div>
            <span className="text-xs text-gray-700">Sumbar</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-400 rounded border border-gray-500"></div>
            <span className="text-xs text-gray-700">Provinsi Lain</span>
          </div>
        </div>
      </div>
    </div>
  );
}
