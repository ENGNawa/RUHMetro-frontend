import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPlaces, getNearestStation } from "../../utilities/api";
import { MapContainer, TileLayer, Marker } from "react-leaflet";

export default function PlaceDetailPage() {
    const { id } = useParams();
    const [place, setPlace] = useState(null);
    const [nearest, setNearest] = useState(null);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");

    useEffect(() => {
        (async () => {
            try {
                setErr("");
                setLoading(true);
                const data = await getPlaces({});
                const p = (Array.isArray(data) ? data : []).find(x => String(x.id) === String(id));
                setPlace(p || null);
                if (p?.lat && p?.lng) {
                    const arr = await getNearestStation(Number(p.lat), Number(p.lng), 1);
                    setNearest(Array.isArray(arr) ? arr[0] : arr);
                }
            } catch {
                setErr("Failed to load place");
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    if (loading) return <section className="place-detail"><div className="loading">Loading…</div></section>;
    if (err) return <section className="place-detail"><div className="error">{err}</div></section>;
    if (!place) return <section className="place-detail"><div className="empty">Place not found</div></section>;

    const km = Number.isFinite(Number(nearest?.distance_km)) ? Number(nearest.distance_km).toFixed(2) : null;

    return (
        <section className="place-detail">
            <div className="place-nav">
                <Link className="back-link" to="/places">← Back</Link>
            </div>

            <h1 className="place-title">{place.name}</h1>

            <div className="place-meta">
                {place.category_name && <p><b>Category:</b> {place.category_name}</p>}
                {place.description && <p><b>Description:</b> {place.description}</p>}
                <p><b>Latitude:</b> {place.lat}</p>
                <p><b>Longitude:</b> {place.lng}</p>
                {nearest && (
                    <p>
                        <b>Nearest station:</b> {nearest.name || nearest.nearest_station_name}
                        {km ? ` — ${km} km` : ""}
                    </p>
                )}
            </div>

            <div className="map-wrap">
                <MapContainer center={[Number(place.lat), Number(place.lng)]} zoom={15} className="leaflet-map">
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <Marker position={[Number(place.lat), Number(place.lng)]} />
                </MapContainer>
            </div>

            <div className="place-actions">
                <a
                    className="btn primary"
                    href={`https://www.google.com/maps?q=${place.lat},${place.lng}`}
                    target="_blank"
                    rel="noreferrer"
                >
                    Open in Google Maps
                </a>
            </div>
        </section>
    );
}