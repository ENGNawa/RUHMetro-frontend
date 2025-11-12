import { useEffect, useMemo, useState } from "react";
import { getNearestStations } from "../utilities/stations";
import { getExplore } from "../utilities/explore";
import { Link } from "react-router-dom";
import locIcon from "../assets/loct2.png";

export default function LeftPage({ className = "",
    from, to, fromName, toName,
    nearestFrom, nearestTo,
    onPickFrom, onPickTo, onSwap
}) {
    const [nearby, setNearby] = useState([]);
    const [loadingNear, setLoadingNear] = useState(false);
    const [trending, setTrending] = useState([]);
    const [loadingTrend, setLoadingTrend] = useState(false);
    useEffect(() => {
        (async () => {
            try {
                setLoadingNear(true);
                let lat = from?.lat, lng = from?.lng;
                if (lat == null || lng == null) {
                    if (navigator.geolocation) {
                        await new Promise((res) => {
                            navigator.geolocation.getCurrentPosition(
                                (g) => { lat = g.coords.latitude; lng = g.coords.longitude; res(); },
                                () => res(),
                                { enableHighAccuracy: true, timeout: 8000 }
                            );
                        });
                    }
                }
                if (lat != null && lng != null) {
                    const list = await getNearestStations(lat, lng, 3);
                    setNearby(Array.isArray(list) ? list : []);
                } else {
                    setNearby([]);
                }
            } finally { setLoadingNear(false); }
        })();
    }, [from?.lat, from?.lng]);
    useEffect(() => {
        (async () => {
            try {
                setLoadingTrend(true);
                const data = await getExplore();
                const arr = Array.isArray(data) ? data : [];
                const freq = {};
                for (const p of arr) {
                    const key =
                        p.category?.name ||
                        p.place?.category?.name ||
                        (p.station?.code ? `S:${p.station.code}` : null);
                    if (!key) continue;
                    freq[key] = (freq[key] || 0) + 1;
                }
                const top = Object.entries(freq)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 6)
                    .map(([name, count]) => ({ name, count }));
                setTrending(top);
            } finally { setLoadingTrend(false); }
        })();
    }, []);

    return (
        <div className={`left-dock ${className || ""}`}>
            <div className="ld-card">
                <div className="ld-title">Quick trip</div>
                <div className="ld-row">
                    <div className="ld-dot origin" />
                    <div className="ld-col">
                        <div className="ld-label">From</div>
                        <div className="ld-value" title={fromName || ""}>
                            {fromName || "Set your location"}
                        </div>
                        {nearestFrom && (
                            <div className="ld-sub">
                                <img
                                    src={locIcon}
                                    alt=""
                                    className="ld-pin"
                                    style={{ width: 14, height: 14, objectFit: "contain", marginRight: 4 }}
                                />
                                {nearestFrom.name || `S:${nearestFrom.code}`} — {Number(nearestFrom.distance_km).toFixed(1)} km
                            </div>
                        )}
                    </div>
                    <button type="button" className="ld-btn" onClick={() => onPickFrom?.()}>Pick</button>
                </div>

                <div className="ld-row">
                    <div className="ld-dot dest" />
                    <div className="ld-col">
                        <div className="ld-label">Destination</div>
                        <div className="ld-value" title={toName || ""}>
                            {toName || "Select destination"}
                        </div>

                        {nearestTo && (
                            <div className="ld-sub">
                                <img
                                    src={locIcon}
                                    alt=""
                                    className="ld-pin"
                                    style={{ width: 14, height: 14, objectFit: "contain", marginRight: 4 }}
                                />
                                {nearestTo.name || `S:${nearestTo.code}`} — {Number(nearestTo.distance_km).toFixed(1)} km
                            </div>
                        )}
                    </div>
                    <button type="button" className="ld-btn" onClick={() => onPickTo?.()}>Pick</button>
                </div>

                <div className="ld-actions">
                    <button type="button" className="ld-swap" onClick={onSwap}>Swap</button>

                </div>
            </div>

            <div className="ld-card">
                <div className="ld-title">Nearby stations</div>
                {loadingNear && <div className="ld-empty">Loading…</div>}
                {!loadingNear && !nearby.length && (
                    <div className="ld-empty">No stations</div>
                )}
                <ul className="ld-list">
                    {nearby.map((s, i) => (
                        <li key={s.id || i} className="ld-item">
                            <div className="ld-line-dot" title={s.line || ""} />
                            <div className="ld-item-main">
                                <div className="ld-item-title">{s.name || s.title || `Station ${s.code || ""}`}</div>
                                <div className="ld-item-sub">
                                    {s.code ? `S:${s.code}` : ""} {s.distance_km ? `· ${Number(s.distance_km).toFixed(1)} km` : ""}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="ld-card">
                <div className="ld-title">Trending</div>
                {loadingTrend && <div className="ld-empty">Loading…</div>}
                {!loadingTrend && !trending.length && (
                    <div className="ld-empty">No data yet</div>
                )}
                <div className="ld-tags">
                    {trending.map(t => (
                        <span key={t.name} className="ld-tag">
                            {t.name} <b>{t.count}</b>
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}