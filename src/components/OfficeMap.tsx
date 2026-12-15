import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

const offices = [
  // Argentina offices
  { name: 'Buenos Aires', country: 'Argentina', coordinates: [-58.3816, -34.6037] },
  { name: 'Córdoba', country: 'Argentina', coordinates: [-64.1888, -31.4201] },
  { name: 'Rosario', country: 'Argentina', coordinates: [-60.6393, -32.9442] },
  { name: 'Mendoza', country: 'Argentina', coordinates: [-68.8272, -32.8895] },
  { name: 'San Miguel de Tucumán', country: 'Argentina', coordinates: [-65.2226, -26.8083] },
  { name: 'La Plata', country: 'Argentina', coordinates: [-57.9545, -34.9215] },
  // España office
  { name: 'Madrid', country: 'España', coordinates: [-3.7038, 40.4168] },
];

const OfficeMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('');
  const [isMapInitialized, setIsMapInitialized] = useState(false);

  const initializeMap = () => {
    if (!mapContainer.current || !mapboxToken) return;

    mapboxgl.accessToken = mapboxToken;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [-40, -20],
      zoom: 2.5,
    });

    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add markers for each office
    offices.forEach((office) => {
      const el = document.createElement('div');
      el.className = 'marker';
      el.style.backgroundColor = office.country === 'España' ? '#3b82f6' : '#0ea5e9';
      el.style.width = '20px';
      el.style.height = '20px';
      el.style.borderRadius = '50%';
      el.style.border = '3px solid white';
      el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
      el.style.cursor = 'pointer';

      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
        `<div style="padding: 8px;">
          <h3 style="font-weight: bold; margin-bottom: 4px; color: #1e40af;">${office.name}</h3>
          <p style="color: #64748b; font-size: 14px;">${office.country}</p>
        </div>`
      );

      new mapboxgl.Marker(el)
        .setLngLat(office.coordinates as [number, number])
        .setPopup(popup)
        .addTo(map.current!);
    });

    setIsMapInitialized(true);
  };

  useEffect(() => {
    return () => {
      map.current?.remove();
    };
  }, []);

  if (!isMapInitialized) {
    return (
      <div className="w-full h-[600px] flex items-center justify-center bg-secondary rounded-lg">
        <Card className="p-6 max-w-md w-full">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Configure Mapbox</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Para visualizar el mapa de oficinas, ingrese su token público de Mapbox.
                Puede obtenerlo en{' '}
                <a
                  href="https://mapbox.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  mapbox.com
                </a>
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mapbox-token">Mapbox Public Token</Label>
              <Input
                id="mapbox-token"
                type="text"
                placeholder="pk.eyJ1..."
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
              />
            </div>
            <Button onClick={initializeMap} className="w-full" disabled={!mapboxToken}>
              Inicializar Mapa
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[600px] rounded-lg overflow-hidden shadow-lg">
      <div ref={mapContainer} className="absolute inset-0" />
    </div>
  );
};

export default OfficeMap;
