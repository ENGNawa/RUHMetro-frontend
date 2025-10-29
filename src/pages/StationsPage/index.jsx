import { useEffect, useState } from "react";
import { getStations, getNearestStation } from "../../utilities/api";

export default function StationsPage() {
    const [stations, setStations] = useState([]);
    const [error, setError] = useState("");
    const [nearest, setNearest] = useState(null);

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
    async function handleNearest() {
        try {
            navigator.geolocation.getCurrentPosition(
                async (pos) => {
                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;

                    const data = await getNearestStation(lat, lng);
                    console.log("nearest APO dataa:", data);
                    setNearest(data);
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
    return (
        <section style={{ padding: 16 }}>
            <h1>Stations</h1>
            <button onClick={handleNearest}>Find Nearest Station</button>

            {nearest && (
                <div style={{ marginTop: 10, padding: 10, border: "1px solid #ccc" }}>
                    <strong>Nearest Station:</strong> {nearest.name}
                    <br />
                    <small>Distance: {nearest.distance_km} km</small>
                </div>
            )}
            {error && <div style={{ color: "crimson" }}>{error}</div>}
            <ul>
                {stations.map((s) => (
                    <li key={s.id}>{s.name}</li>
                ))}
            </ul>
        </section>
    );
}