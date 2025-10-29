import { useEffect, useState } from "react";
import { getStations } from "../../utilities/api";

export default function StationsPage() {
    const [stations, setStations] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        (async () => {
            try {
                const data = await getStations();
                setStations(data);
            } catch (e) {
                setError("تعذر جلب المحطات");
                console.error(e);
            }
        })();
    }, []);

    return (
        <section style={{ padding: 16 }}>
            <h1>Stations</h1>
            {error && <div style={{ color: "crimson" }}>{error}</div>}
            <ul>
                {stations.map((s) => (
                    <li key={s.id}>{s.name}</li>
                ))}
            </ul>
        </section>
    );
}