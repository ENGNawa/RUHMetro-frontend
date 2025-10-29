import { useEffect, useState } from "react";
import { getStations, getNearestStation, getStationsByLine, getLines } from "../../utilities/api";
import { Link } from "react-router-dom";

export default function StationsPage() {
    const [stations, setStations] = useState([]);
    const [lines, setLines] = useState([]);
    const [selectedLine, setSelectedLine] = useState("");
    const [error, setError] = useState("");
    const [nearest, setNearest] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                const data = await getStations();
                setStations(data);
            } catch (e) {
                setError("Error");
                console.error(e);
            }
        })();
    }, []);

    useEffect(() => {
        (async () => {
            try {
                const ls = await getLines();
                setLines(ls);
            } catch (e) {
                console.error(e);
            }
        })();
    }, []);

    async function handleNearest() {
        try {
            navigator.geolocation.getCurrentPosition(
                async (pos) => {
                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;

                    const data = await getNearestStation(lat, lng);
                    console.log("nearest APO dataa:", data);

                    const result = Array.isArray(data) ? data[0] : data;
                    setNearest(result);

                },
                (err) => {
                    alert("Enable location in the browser");
                    console.error(err);
                }
            );
        } catch (error) {
            console.error("Error fetching nearest station:", error);
        }
    }
    async function handleFilterClick() {
        if (!selectedLine) {
            const all = await getStations();
            setStations(all);
            return;
        }
        const lineId = Number(selectedLine);
        const filtered = await getStationsByLine(lineId);
        setStations(filtered);
    }
    async function handleReset() {
        try {
            setSelectedLine("");
            setNearest(null);
            setError("");
            const all = await getStations();
            setStations(all);
        } catch (e) {
            console.error(e);
        }
    }
    return (
        <section style={{ padding: 16 }}>
            <h1>Stations</h1>
            <div style={{ display: "flex", gap: 8, alignItems: "center", margin: "8px 0 12px" }}>
                <label>
                    Line:
                    <select
                        value={selectedLine}
                        onChange={(e) => setSelectedLine(e.target.value)}
                        style={{ marginLeft: 6 }}
                    >
                        <option value="">All</option>
                        {lines.map((l) => (
                            <option key={l.id} value={l.id}>
                                {l.name} ({l.code})
                            </option>
                        ))}
                    </select>
                </label>

                <button onClick={handleFilterClick}>Filter</button>
                <button onClick={handleReset}>Reset</button>

                <button onClick={handleNearest} style={{ marginLeft: "auto" }}>
                    Find Nearest Station
                </button>
            </div>

            {nearest && (
                <div style={{ marginTop: 10, padding: 10, border: "1px solid #ccc" }}>
                    <strong>Nearest Station:</strong> {nearest.name}
                    <br />
                    <small>
                        Distance:{" "}
                        {nearest?.distance_km != null
                            ? Number(nearest.distance_km).toFixed(1)
                            : "—"}{" "}
                        km
                    </small>
                </div>
            )}

            {error && <div style={{ color: "crimson", marginTop: 8 }}>{error}</div>}

            <ul style={{ marginTop: 12 }}>
                {stations.map((s) => (
                    <li key={s.id}>
                        <Link to={`/stations/${s.id}`}>{s.name}</Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}