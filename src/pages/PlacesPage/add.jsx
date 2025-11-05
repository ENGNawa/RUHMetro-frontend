import { useEffect, useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { getCategories, getStations, getNearestStation, createPlace } from "../../utilities/api";
import "leaflet/dist/leaflet.css";

function ClickCatcher({ onPick }) {
    useMapEvents({
        click(e) {
            const lat = Number(e.latlng.lat.toFixed(7));
            const lng = Number(e.latlng.lng.toFixed(7));
            onPick({ lat, lng });
        },
    });
    return null;
}

export default function AddPlacePage() {
    const nav = useNavigate();
    const [sp] = useSearchParams();
    const prefillCategory = useMemo(() => sp.get("category_id") || "", [sp]);

    const [categories, setCategories] = useState([]);
    const [stations, setStations] = useState([]);

    const [form, setForm] = useState({
        name: "",
        description: "",
        category: "",
        station: "",
        latitude: "",
        longitude: "",
    });

    const [mapPos, setMapPos] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (prefillCategory) {
            setForm(f => ({ ...f, category: prefillCategory }));
        }
    }, [prefillCategory]);

    useEffect(() => {
        (async () => {
            try {
                const [cats, sts] = await Promise.all([getCategories(), getStations()]);
                setCategories(Array.isArray(cats) ? cats : []);
                setStations(Array.isArray(sts) ? sts : []);
            } catch {
                setError("Failed to load categories/stations");
            }
        })();
    }, []);

    function onMapPick(p) {
        setMapPos([p.lat, p.lng]);
        setForm(f => ({ ...f, latitude: p.lat, longitude: p.lng }));
    }

    async function handleUseNearest() {
        try {
            setError("");
            if (!form.latitude || !form.longitude) {
                setError("Select a point on the map first");
                return;
            }
            const arr = await getNearestStation(Number(form.latitude), Number(form.longitude), 1);
            const nearest = Array.isArray(arr) ? arr[0] : arr;
            if (nearest?.id) {
                setForm(f => ({ ...f, station: String(nearest.id) }));
            } else {
                setError("No nearest station found");
            }
        } catch {
            setError("Failed to fetch nearest station");
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSaving(true);
        try {
            if (!form.name || !form.category || !form.latitude || !form.longitude) {
                setError("Name, category and map location are required");
                setSaving(false);
                return;
            }
            const payload = {
                name: form.name,
                description: form.description || "",
                category: Number(form.category),
                nearest_station: form.station ? Number(form.station) : null,
                lat: Number(Number(form.latitude).toFixed(7)),
                lng: Number(Number(form.longitude).toFixed(7)),
            };
            await createPlace(payload);
            nav("/places");
        } catch (e2) {
            setError(e2.message || "Failed to save");
        } finally {
            setSaving(false);
        }
    }

    return (
        <section className="place-add">
            <h1>Add Place</h1>
            {error && <div className="error">{error}</div>}

            <form onSubmit={handleSubmit} className="place-form">
                <label>
                    Name
                    <input
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        required
                    />
                </label>

                <label>
                    Category
                    <select
                        value={form.category}
                        onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                        required
                    >
                        <option value="">Select</option>
                        {categories.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                </label>

                <label>
                    Station (optional)
                    <select
                        value={form.station}
                        onChange={e => setForm(f => ({ ...f, station: e.target.value }))}
                    >
                        <option value="">None</option>
                        {stations.map(s => (
                            <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                        ))}
                    </select>
                </label>

                <button type="button" className="btn" onClick={handleUseNearest}>
                    Use nearest station to map point
                </button>

                <label>
                    Description (optional)
                    <textarea
                        rows={3}
                        value={form.description}
                        onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    />
                </label>

                <div className="map-wrap">
                    <p className="muted">Pick location on map</p>

                    <MapContainer
                        center={[24.7136, 46.6753]}
                        zoom={12}
                        className="leaflet-map"
                        scrollWheelZoom={true}
                        style={{ height: 380, width: "100%" }}
                    >
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        <ClickCatcher onPick={onMapPick} />
                        {mapPos && <Marker position={mapPos} />}
                    </MapContainer>

                    <small className="coords">
                        {form.latitude && form.longitude
                            ? `lat: ${Number(form.latitude).toFixed(7)}, lng: ${Number(form.longitude).toFixed(7)}`
                            : "No point selected"}
                    </small>
                </div>

                <div className="row end">
                    <button type="submit" className="btn primary" disabled={saving}>
                        {saving ? "Saving..." : "Save Place"}
                    </button>
                </div>
            </form>
        </section>
    );
}