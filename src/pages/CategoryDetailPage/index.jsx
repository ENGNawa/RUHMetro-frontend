// pages/CategoryDetailPage/index.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCategory, getPlaces } from "../../utilities/api";

export default function CategoryDetailPage() {
    const { id } = useParams();
    const [cat, setCat] = useState(null);
    const [places, setPlaces] = useState([]);
    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true); setErr("");
                const c = await getCategory(id);
                setCat(c || null);
                const p = await getPlaces({ category_id: id });
                setPlaces(Array.isArray(p) ? p : []);
            } catch {
                setErr("Failed to load");
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    if (loading) return <section className="page-pad">Loading…</section>;

    return (
        <section className="page-pad">
            <div className="mb-8"><Link to="/categories">← Back</Link></div>
            <h1>{cat ? `${cat.name} (${cat.code})` : "Category"}</h1>

            {err && <div className="error mt-8">{err}</div>}

            {places.length === 0 ? (
                <p className="mt-12">No places in this category yet</p>
            ) : (
                <ul className="place-grid mt-12">
                    {places.map(p => (
                        <li key={p.id} className="place-card">
                            <Link to={`/places/${p.id}`} className="place-link">
                                <div className="place-title">{p.name}</div>
                                {p.address && <div className="place-sub">{p.address}</div>}
                                <div className="place-cta">View details →</div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}