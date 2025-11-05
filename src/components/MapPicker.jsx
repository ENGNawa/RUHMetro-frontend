import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { useMemo, useState } from "react";

import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
const DefaultIcon = L.icon({ iconUrl, iconRetinaUrl, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

const RIYADH = { lat: 24.7136, lng: 46.6753 };

export default function MapPicker({ onSelect }) {
    const [pos, setPos] = useState(null);

    function ClickLayer() {
        useMapEvents({
            click(e) {
                const p = { lat: e.latlng.lat, lng: e.latlng.lng, source: "map" };
                setPos(p);
                onSelect(p);
            }
        });
        return null;
    }

    function useMyLocation() {
        if (!navigator.geolocation) return alert("Geolocation not supported.");
        navigator.geolocation.getCurrentPosition(
            (g) => {
                const p = { lat: g.coords.latitude, lng: g.coords.longitude, source: "device" };
                setPos(p);
                onSelect(p);
            },
            (err) => alert("Couldn't get location: " + err.message),
            { enableHighAccuracy: true, timeout: 12000 }
        );
    }

    const center = useMemo(
        () => (pos ? [pos.lat, pos.lng] : [RIYADH.lat, RIYADH.lng]),
        [pos]
    );

    return (
        <div className="map-wrap">
            <div className="search-overlay" style={{ display: 'flex', gap: 8 }}>
                <button className="gps-btn" onClick={useMyLocation}>Use my location</button>
            </div>

            <MapContainer center={center} zoom={13} style={{ height: 420, width: '100%', borderRadius: 10 }}>
                <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <ClickLayer />
                {pos && <Marker position={[pos.lat, pos.lng]} />}
            </MapContainer>
        </div>
    );
}