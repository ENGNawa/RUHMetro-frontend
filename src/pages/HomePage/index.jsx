import { useState } from "react";
import { Link } from "react-router-dom";
import ExploreDetail from "../ExplorePage/ExploreDetailPage";
import ExploreFeed from "../ExplorePage/ExploreFeed";
import LeftPage from "../../components/LeftPage";
import MapModel from "../../components/MapModel";
import { getNearestStations } from "../../utilities/stations";
import { reverseGeocode } from "../../utilities/geocode";
import "./style.css";
import locIcon from "../../assets/loct2.png";

function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371, toRad = v => (v * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
const fmtKm = (n) => `${(Math.round(n * 10) / 10).toFixed(1)} km`;

export default function HomePage() {
    const [detailsId, setDetailsId] = useState(null);
    const [showPicker, setShowPicker] = useState(null);
    const [from, setFrom] = useState(null);
    const [to, setTo] = useState(null);
    const [fromName, setFromName] = useState(null);
    const [toName, setToName] = useState(null);
    const [nearestFrom, setNearestFrom] = useState(null);
    const [nearestTo, setNearestTo] = useState(null);
    const [dockOpen, setDockOpen] = useState(false);

    async function updateNearest(kind, pos) {
        try {
            const list = await getNearestStations(pos.lat, pos.lng, 1);
            const item = Array.isArray(list) ? list[0] : list;
            if (!item) return;
            let km = item.distance_km;
            if (km == null && item.lat != null && item.lng != null) {
                km = haversineKm(pos.lat, pos.lng, item.lat, item.lng);
            }
            const payload = { ...item, distance_km: km };
            if (kind === "from") setNearestFrom(payload);
            if (kind === "to") setNearestTo(payload);
        } catch (e) { console.warn("nearest failed", e); }
    }

    async function handleSelect(position) {
        const name = await reverseGeocode(position.lat, position.lng);
        if (showPicker === "from") {
            setFrom(position); setFromName(name);
            await updateNearest("from", position);
        }
        if (showPicker === "to") {
            setTo(position); setToName(name);
            await updateNearest("to", position);
        }
        setShowPicker(null);
    }

    function handleSwap() {
        const f = from, fn = fromName, nf = nearestFrom;
        setFrom(to); setFromName(toName); setNearestFrom(nearestTo);
        setTo(f); setToName(fn); setNearestTo(nf);
    }

    return (
        <div className="home-page">
            <div className="home-layout">
                <LeftPage
                    className={dockOpen ? "open" : ""}
                    from={from}
                    to={to}
                    fromName={fromName}
                    toName={toName}
                    nearestFrom={nearestFrom}
                    nearestTo={nearestTo}
                    onPickFrom={() => setShowPicker("from")}
                    onPickTo={() => setShowPicker("to")}
                    onSwap={handleSwap}
                />
                <button className="mobile-trip-btn" onClick={() => setDockOpen(!dockOpen)}>
                    <img src={locIcon} alt="Trip" className="mobile-trip-icon" />
                </button>
                <div className="explore-area">
                    <div className="timeline-wrap">
                        <ExploreFeed className="feed--fluid" />
                    </div>

                    <Link to="/posts/add" className="compose-fab" title="Write post" aria-label="Write post">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </Link>
                </div>
                {
                    detailsId && (
                        <div className="modal-bg" onClick={() => setDetailsId(null)}>
                            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                                <div className="modal-header">
                                    <b>Details</b>
                                    <button className="close-btn" onClick={() => setDetailsId(null)}>✕</button>
                                </div>
                                <ExploreDetail placeId={detailsId} onBack={() => setDetailsId(null)} />
                            </div>
                        </div>
                    )
                }
                {
                    showPicker && (
                        <MapModel
                            onClose={() => setShowPicker(null)}
                            onSelect={handleSelect}
                        />
                    )
                }
            </div ></div>
    );
}