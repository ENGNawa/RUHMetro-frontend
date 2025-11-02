// src/pages/StationDetailPage/index.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getStations, getPlaces, getCategories } from "../../utilities/api";

export default function StationDetailPage() {
    const { stationId } = useParams();
    const [station, setStation] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const [categories, setCategories] = useState([]);
    const [cat, setCat] = useState("");
    const [places, setPlaces] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                setError("");
                const [allStations, cats] = await Promise.all([getStations(), getCategories()]);
                const found = allStations.find((s) => String(s.id) === String(stationId));
                setStation(found || null);
                setCategories(Array.isArray(cats) ? cats : []);
            } catch {
                setError("Failed to load station");
            } finally {
                setLoading(false);
            }
        })();
    }, [stationId]);

    async function handleNearby() {
        try {
            if (!station) return;
            setError("");
            const params = { lat: Number(station.lat), lng: Number(station.lng) };
            if (cat) params.category_id = cat;
            const data = await getPlaces(params);
            setPlaces(Array.isArray(data) ? data : []);
        } catch {
            setError("Failed to load nearby places");
        }
    }

    if (loading) return <section className="station-detail"><div className="loading">Loading...</div></section>;
    if (error) return <section className="station-detail"><p className="error">{error}</p></section>;
    if (!station) return (
        <section className="station-detail">
            <p className="empty">No station found with this ID.</p>
            <Link to="/stations" className="back-link">Back to all stations</Link>
        </section>
    );

    return (
        <section className="station-detail">
            <Link to="/stations" className="back-link">← Back to Stations</Link>

            <h1 className="station-title">{station.name}</h1>
            <div className="station-meta">
                <span><b>Code:</b> {station.code}</span>
                {station.line && <span><b>Line:</b> {station.line.name} ({station.line.code})</span>}
                <span><b>Latitude:</b> {station.lat}</span>
                <span><b>Longitude:</b> {station.lng}</span>
            </div>

            <div className="station-controls">
                <label className="ctrl">
                    Category:
                    <select value={cat} onChange={(e) => setCat(e.target.value)}>
                        <option value="">All</option>
                        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </label>
                <button className="btn" onClick={handleNearby}>Places near this station</button>
                <a
                    className="btn outline"
                    href={`https://www.google.com/maps?q=${station.lat},${station.lng}`}
                    target="_blank"
                    rel="noreferrer"
                >
                    View on Map
                </a>
            </div>

            {
                places.length > 0 && (
                    <div className="nearby-block">
                        <h3 className="nearby-title">Nearby places</h3>
                        <ul className="nearby-list">
                            {places.map((p) => (
                                <li key={p.id} className="nearby-item">
                                    <span className="nearby-name">{p.name}</span>
                                    <span className="nearby-meta">
                                        {p.category_name ? ` — ${p.category_name}` : ""}
                                        {p.distance_km != null ? ` — ${Number(p.distance_km).toFixed(2)} km` : ""}
                                        {p.nearest_station_name ? ` — Station: ${p.nearest_station_name} (${p.nearest_station_code})` : ""}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )
            }
        </section >
    );
}