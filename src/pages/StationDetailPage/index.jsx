import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getStations } from "../../utilities/api";

export default function StationDetailPage() {
    const { stationId } = useParams();
    const [station, setStation] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                const allStations = await getStations();
                const found = allStations.find((s) => String(s.id) === String(stationId));
                setStation(found || null);
            } catch (e) {
                console.error(e);
                setError("Failed to fetch station data");
            } finally {
                setLoading(false);
            }
        })();
    }, [stationId]);

    if (loading) return <section className="station-detail">Loading...</section>;

    if (error)
        return (
            <section className="station-detail">
                <p style={{ color: "crimson" }}>{error}</p>
            </section>
        );

    if (!station)
        return (
            <section className="station-detail">
                <p>No station found with this ID.</p>
                <Link to="/stations">Back to all stations</Link>
            </section>
        );

    return (
        <section className="station-detail">
            <Link to="/stations" className="back-link">
                ← Back to Stations
            </Link>

            <h1>{station.name}</h1>
            <p>
                <b>Code:</b> {station.code}
            </p>
            {station.line && (
                <p>
                    <b>Line:</b> {station.line.name} ({station.line.code})
                </p>
            )}
            <p>
                <b>Latitude:</b> {station.lat}
            </p>
            <p>
                <b>Longitude:</b> {station.lng}
            </p>

            <button
                onClick={() =>
                    window.open(
                        `https://www.google.com/maps?q=${station.lat},${station.lng}`,
                        "_blank"
                    )
                }
            >
                View on Map
            </button>
        </section >
    );
}