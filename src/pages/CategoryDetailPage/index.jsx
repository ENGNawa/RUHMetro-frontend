import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCategory, getPlaces } from "../../utilities/api";

export default function CategoryDetailPage() {
    const { id } = useParams();
    const [cat, setCat] = useState(null);
    const [places, setPlaces] = useState([]);
    const [nearest, setNearest] = useState(null);
    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(true);

    async function load() {
        setErr(""); setNearest(null); setLoading(true);
        try {
            const c = await getCategory(id);
            setCat(c || null);
            const p = await getPlaces({ category_id: id });
            setPlaces(Array.isArray(p) ? p : []);
        } catch {
            setErr("Failed to loaad");
        } finally { setLoading(false); }
    }

    useEffect(() => { load(); }, [id]);

    function handleNearest() {
        setErr(""); setNearest(null);
        if (!("geolocation" in navigator)) { setErr("Enable location"); return; }
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const lat = Number(pos.coords.latitude.toFixed(7));
            const lng = Number(pos.coords.longitude.toFixed(7));
            try {
                const data = await getPlaces({ category_id: id, lat, lng });
                const arr = Array.isArray(data) ? data : [];
                setPlaces(arr);
                setNearest(arr[0] || null);
            } catch { setErr("Location fetch failed"); }
        }, () => setErr("Location denied"));
    }

    if (loading) return <section style={{ padding: 16 }}>Loadimg…</section>;

    return (
        <section className="page-pad">
            <div className="mb-8"><Link to="/categories">← Back</Link></div>
            <h1>{cat ? `${cat.name} (${cat.code})` : "Category"}</h1>

            <div className="row gap-8 mt-8 mb-14">
                <button onClick={handleNearest}>Nearest place</button>
                <Link className="btn" to={`/places/add?category=${id}`}>Add place</Link>
            </div>

            {err && <div className="error mb-8">{err}</div>}

            {nearest && (
                <div className="card mb-12">
                    <strong>Nearest:</strong> {nearest.name}
                    {nearest.distance_km != null && <> — {Number(nearest.distance_km).toFixed(2)} km</>}
                    {nearest.nearest_station_name && (
                        <div className="muted">
                            Station: {nearest.nearest_station_name} ({nearest.nearest_station_code})
                        </div>
                    )}
                </div>
            )}

            {places.length === 0 ? (
                <p>No places in this category yet</p>
            ) : (
                <ul className="mt-8">
                    {places.map((p) => (
                        <li key={p.id} className="mb-8">
                            <div className="col">
                                <span className="bold">{p.name}</span>
                                {p.distance_km != null && <small>{Number(p.distance_km).toFixed(2)} km away</small>}
                                {p.nearest_station_name && (
                                    <small>Station: {p.nearest_station_name} ({p.nearest_station_code})</small>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}