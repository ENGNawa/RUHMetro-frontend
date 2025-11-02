import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getPlaces, getCategories } from "../../utilities/api";

export default function PlacesPage() {
    const [sp, setSp] = useSearchParams();
    const [cat, setCat] = useState(() => sp.get("category_id") || "");
    const [places, setPlaces] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");

    const params = useMemo(() => {
        const p = {};
        if (cat) p.category_id = cat;
        return p;
    }, [cat]);

    useEffect(() => {
        (async () => {
            try {
                const cats = await getCategories();
                setCategories(Array.isArray(cats) ? cats : []);
            } catch { }
        })();
    }, []);

    useEffect(() => {
        if (cat) setSp({ category_id: String(cat) }, { replace: true });
        else setSp({}, { replace: true });

        (async () => {
            try {
                setLoading(true);
                setErr("");
                const data = await getPlaces(params);
                setPlaces(Array.isArray(data) ? data : []);
            } catch {
                setErr("Failed to load places");
            } finally {
                setLoading(false);
            }
        })();
    }, [cat, params, setSp]);

    return (
        <section className="places-page">
            <div className="places-head">
                <h1>Places</h1>
                <Link className="btn-add" to="/places/add">Add Place</Link>
            </div>

            <div className="places-filter">
                <label>
                    Category:
                    <select value={cat} onChange={(e) => setCat(e.target.value)}>
                        <option value="">All</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                </label>
                <button className="btn-reset" onClick={() => setCat("")}>Reset</button>
            </div>

            {loading && <p className="loading">Loading…</p>}
            {err && <p className="error">{err}</p>}

            {!loading && places.length === 0 ? (
                <p className="empty">No places found.</p>
            ) : (
                <ul className="places-list">
                    {places.map((p) => (
                        <li key={p.id} className="places-item">
                            <Link to={`/places/${p.id}`} className="place-link">
                                {p.name}
                            </Link>
                            {p.category_name ? ` — ${p.category_name}` : ""}
                            {p.distance_km != null ? ` — ${Number(p.distance_km).toFixed(1)} km` : ""}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}