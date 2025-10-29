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
                const allLines = await getLines();
                const found = allLines.find((l) => String(l.id) === String(lineId)) || null;
                setLine(found);

                const data = await getStationsByLine(Number(lineId));
                setStations(data);
            } catch (e) {
                console.error(e);
                setError("Error ");
            } finally {
                setLoading(false);
            }
        })();
    }, [lineId]);

    if (loading) return <section style={{ padding: 16 }}>Loading…</section>;

    return (
        <section style={{ padding: 16 }}>
            <div style={{ marginBottom: 8 }}>
                <Link to="/lines">← Back to Lines</Link>
            </div>

            <h1>
                {`line ? ${line.name} (${line.code}) : Line #${lineId}`} – Stations
            </h1>

            {error && <div style={{ color: "crimson", marginTop: 8 }}>{error}</div>}

            {stations.length === 0 ? (
                <p style={{ marginTop: 12 }}>No stations for this line yet.</p>
            ) : (
                <ul style={{ marginTop: 12 }}>
                    {stations.map((s) => (
                        <li key={s.id}>
                            <Link to={`/stations/${s.id}`}>{s.name}</Link></li>
                    ))}
                </ul>
            )
            }
        </section >
    );
}