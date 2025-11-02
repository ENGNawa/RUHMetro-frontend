import { useEffect, useState, useMemo } from "react";
import { authFetch, getAccessToken } from "../../utilities/auth";
import { getStations, getNearestStation, getStationsByLine, getLines, createStation, updateStation, deleteStation, } from "../../utilities/api";
import { Link } from "react-router-dom";

export default function StationsPage() {
    const [stations, setStations] = useState([]);
    const [lines, setLines] = useState([]);
    const [selectedLine, setSelectedLine] = useState("");
    const [error, setError] = useState("");
    const [nearest, setNearest] = useState(null);
    const [me, setMe] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);

    const authed = !!getAccessToken();
    const isAdmin = !!me?.is_staff;

    useEffect(() => {
        (async () => {
            try {
                const [ls, st] = await Promise.all([getLines(), getStations()]);
                setLines(ls);
                setStations(st);
                if (authed) {
                    const r = await authFetch("http://127.0.0.1:8000/api/auth/me/");
                    if (r.ok) setMe(await r.json());
                }
            } catch (e) {
                setError("Error");
            }
        })();
    }, [authed]);

    async function reloadStations() {
        const all = await getStations();
        setStations(all);
    }

    async function handleNearest() {
        try {
            navigator.geolocation.getCurrentPosition(
                async (pos) => {
                    const lat = pos.coords.latitude;
                    const lng = pos.coords.longitude;
                    const data = await getNearestStation(lat, lng);
                    const result = Array.isArray(data) ? data[0] : data;
                    setNearest(result);
                },
                () => alert("Enable location in the browser")
            );
        } catch { }
    }

    async function handleFilterClick() {
        if (!selectedLine) {
            await reloadStations();
            return;
        }
        const lineId = Number(selectedLine);
        const filtered = await getStationsByLine(lineId);
        setStations(filtered);
    }

    async function handleReset() {
        setSelectedLine("");
        setNearest(null);
        setError("");
        await reloadStations();
    }

    async function onSubmit(e) {
        e.preventDefault();
        const f = e.currentTarget;
        const payload = {
            code: f.code.value.trim(),
            name: f.name.value.trim(),
            lat: f.lat.value.trim(),
            lng: f.lng.value.trim(),
            line: Number(f.line_id.value),
        };
        try {
            if (editing) await updateStation(editing.id, payload, authFetch);
            else await createStation(payload, authFetch);
            setShowForm(false);
            setEditing(null);
            await reloadStations();
        } catch {
            alert("Save failed");
        }
    }

    async function onDelete(id) {
        if (!confirm("Delete this station?")) return;
        try {
            await deleteStation(id, authFetch);
            setStations((prev) => prev.filter((s) => s.id !== id));
        } catch {
            alert("Delete failed");
        }
    }

    const lineOptions = useMemo(
        () => lines.map((l) => ({ id: l.id, label: `${l.name}(${l.code})` })),
        [lines]
    );
    return (
        <section className="stations-page">

            <div className="stations-head">
                <h1>Stations</h1>
            </div>

            <div className="stations-filter">
                <label>
                    Line:
                    <select value={selectedLine} onChange={(e) => setSelectedLine(e.target.value)}>
                        <option value="">All</option>
                        {lines.map((l) => (
                            <option key={l.id} value={l.id}>{l.name} ({l.code})</option>
                        ))}
                    </select>
                </label>

                <button onClick={handleFilterClick}>Filter</button>
                <button onClick={handleReset}>Reset</button>

                <button className="btn-nearest" onClick={handleNearest}>
                    Find Nearest Station
                </button>
            </div>

            {isAdmin && !showForm && !editing && (
                <button className="btn-add" onClick={() => { setShowForm(true); setEditing(null); }}>
                    + Add Station
                </button>
            )}

            {isAdmin && (showForm || editing) && (
                <form className="station-form" onSubmit={onSubmit}>
                    <h3>{editing ? "Edit Station" : "Add Station"}</h3>

                    <input name="code" placeholder="Code" defaultValue={editing?.code || ""} required />
                    <input name="name" placeholder="Name" defaultValue={editing?.name || ""} required />
                    <input name="lat" placeholder="Latitude" defaultValue={editing?.lat ?? ""} required />
                    <input name="lng" placeholder="Longitude" defaultValue={editing?.lng ?? ""} required />

                    <select name="line_id" defaultValue={editing?.line || ""} required>
                        <option value="" disabled>Select line</option>
                        {lineOptions.map((o) => (
                            <option key={o.id} value={o.id}>{o.label}</option>
                        ))}
                    </select>

                    <div className="form-actions">
                        <button type="submit">{editing ? "Update" : "Create"}</button>
                        <button type="button" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</button>
                    </div>
                </form>
            )}

            {nearest && (
                <div className="nearest-box">
                    <strong>Nearest:</strong> {nearest.name}
                    <br />
                    <small>Distance: {nearest?.distance_km != null ? Number(nearest.distance_km).toFixed(1) : "—"} km</small>
                </div>
            )}

            {error && <div className="error">{error}</div>}

            <ul className="stations-list">
                {stations.map((s) => (
                    <li key={s.id} className="station-item">
                        <Link to={`/stations/${s.id}`}>{s.name}</Link>

                        {isAdmin && (
                            <span className="station-actions">
                                <button onClick={() => { setEditing(s); setShowForm(true); }}>Edit</button>
                                <button onClick={() => onDelete(s.id)}>Delete</button>
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </section >
    );
}