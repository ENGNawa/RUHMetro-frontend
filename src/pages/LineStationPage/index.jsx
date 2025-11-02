import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getStationsByLine, getLines } from "../../utilities/api";

export default function LineStationsPage() {
    const { lineId } = useParams();
    const [stations, setStations] = useState([]);
    const [line, setLine] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                setError("");
                const allLines = await getLines();
                const found = allLines.find((l) => String(l.id) === String(lineId)) || null;
                setLine(found);
                const data = await getStationsByLine(Number(lineId));
                setStations(Array.isArray(data) ? data : []);
            } catch {
                setError("Failed to load this line and its stations");
            } finally {
                setLoading(false);
            }
        })();
    }, [lineId]);

    if (loading) return <section className="ls-page"><div className="ls-loading">Loading…</div></section>;

    return (
        <section className="ls-page">
            <div className="ls-head">
                <Link to="/lines" className="ls-back">← Back to Lines</Link>
            </div>

            <h1 className="ls-title">
                {line ? `${line.name} (${line.code})` : `Line #${lineId}`} – Stations
            </h1>

            {error && <div className="ls-error">{error}</div>}

            {stations.length === 0 ? (
                <p className="ls-empty">No stations for this line yet.</p>
            ) : (
                <ul className="ls-list">
                    {stations.map((s) => (
                        <li key={s.id} className="ls-item">
                            <Link to={`/stations/${s.id}`} className="ls-link">{s.name}</Link>
                        </li>
                    ))}
                </ul>
            )
            }
        </section >
    );
}