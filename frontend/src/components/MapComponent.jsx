import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in Leaflet with React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function MapComponent({ points }) {
    const position = [48.8566, 2.3522]; // Default center (Paris)

    return (
        <MapContainer center={position} zoom={13} style={{ height: '400px', width: '100%' }} className="rounded-lg shadow-md z-0">
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {points.map(point => (
                <Marker key={point.id} position={[point.latitude, point.longitude]}>
                    <Popup>
                        <div className="p-2">
                            <h3 className="font-bold">{point.type}</h3>
                            <p>Fill Level: <span className={point.fillLevel > 90 ? 'text-red-600 font-bold' : ''}>{point.fillLevel}%</span></p>
                            <p>Status: {point.status}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}

export default MapComponent;
