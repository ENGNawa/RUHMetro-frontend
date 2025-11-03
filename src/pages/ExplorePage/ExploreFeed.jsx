import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getExplore, getComments, addComment, ratePost } from "../../utilities/explore";
import { getAccessToken } from "../../utilities/auth";

export default function ExploreFeed() {
    const [items, setItems] = useState([]);
    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(true);
    const authed = !!getAccessToken();

    const [openComments, setOpenComments] = useState({});
    const [commentsMap, setCommentsMap] = useState({});
    const [inputs, setInputs] = useState({});
    const [sendingId, setSendingId] = useState(null);
    const [likingId, setLikingId] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                setErr("");
                const data = await getExplore();
                const list = Array.isArray(data) ? data.map(p => ({
                    comments_count: p.comments_count ?? 0,
                    ratings_count: p.ratings_count ?? 0,
                    avg_rating: p.avg_rating ?? null,
                    my_rating: p.my_rating ?? null,
                    ...p,
                })) : [];
                setItems(list);
            } catch {
                setErr("Failed to load feed");
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    async function toggleComments(postId) {
        const willOpen = !openComments[postId];
        setOpenComments(prev => ({ ...prev, [postId]: willOpen }));
        if (willOpen && !commentsMap[postId]) {
            try {
                const list = await getComments(postId);
                setCommentsMap(prev => ({ ...prev, [postId]: Array.isArray(list) ? list : [] }));
            } catch { }
        }
    }

    async function sendComment(postId) {
        if (!authed) return alert("Please login to comment");
        const text = (inputs[postId] || "").trim();
        if (!text) return;
        try {
            setSendingId(postId);
            const c = await addComment(postId, text);
            setCommentsMap(prev => ({ ...prev, [postId]: [...(prev[postId] || []), c] }));
            setItems(prev => prev.map(p => p.id === postId ? { ...p, comments_count: (p.comments_count || 0) + 1 } : p));
            setInputs(prev => ({ ...prev, [postId]: "" }));
        } catch {
            alert("Failed to add comment");
        } finally {
            setSendingId(null);
        }
    }

    async function toggleLike(postId, current) {
        if (!authed) return alert("Please login to rate");
        try {
            setLikingId(postId);
            const newVal = current ? 0 : 5;
            const r = await ratePost(postId, newVal || 1);
            setItems(prev => prev.map(p => {
                if (p.id !== postId) return p;
                const had = !!p.my_rating;
                const nowHas = !!r.value;
                const deltaCount = had === nowHas ? 0 : (nowHas ? +1 : -1);
                const ratings_count = (p.ratings_count || 0) + deltaCount;
                return { ...p, my_rating: r.value || null, ratings_count };
            }));
        } catch {
            alert("Failed to rate");
        } finally {
            setLikingId(null);
        }
    }

    if (loading) return <p className="feed-empty">Loading…</p>;
    if (err) return <p className="feed-empty">{err}</p>;
    if (!items.length) return <p className="feed-empty">No posts yet.</p>;

    return (
        <div className="feed">
            {items.map((p) => (
                <article key={p.id} className="feed-card">
                    <div className="feed-head">
                        <div className="feed-avatar" aria-hidden />
                        <div className="feed-meta">
                            <span className="feed-author">{p.author || "User"}</span>
                            <span className="feed-sub">{new Date(p.created_at).toLocaleString()}</span>
                        </div>
                        <button
                            className={`like-btn ${p.my_rating ? "on" : ""}`}
                            onClick={() => toggleLike(p.id, p.my_rating)}
                            disabled={likingId === p.id}
                            title="Like"
                        >♥</button>
                    </div>

                    <h3 className="feed-title">{p.title}</h3>
                    {p.body && <p className="feed-body">{p.body}</p>}

                    {
                        p.image && (
                            <div className="post-card__media">
                                <img
                                    src={p.image}
                                    alt=""
                                    className="post-card__img"
                                    loading="lazy"
                                    decoding="async"
                                    sizes="(max-width: 720px) 100vw, 720px"
                                />
                            </div>
                        )
                    }
                    <div className="feed-foot">
                        {p.place?.id && <Link to={`/places/${p.place.id}`}>Place: {p.place.name}</Link>}
                        {p.station?.id && <span> · Station: {p.station.code}</span>}
                        {typeof p.avg_rating === "number" && <span> · ⭐ {(p.avg_rating).toFixed(1)}</span>}

                        <span> · ❤ {p.ratings_count ?? 0}</span>

                        <button className="cmt-toggle" onClick={() => toggleComments(p.id)}>
                            💬 {p.comments_count ?? 0}
                        </button>
                    </div>
                    {
                        openComments[p.id] && (
                            <div className="cmt-wrap">
                                <ul className="cmt-list">
                                    {(commentsMap[p.id] || []).map(c => (
                                        <li key={c.id}><b>{c.author || "User"}:</b> {c.body}</li>
                                    ))}
                                </ul>
                                <div className="cmt-form">
                                    <input
                                        placeholder="Write a comment…"
                                        value={inputs[p.id] || ""}
                                        onChange={(e) => setInputs(prev => ({ ...prev, [p.id]: e.target.value }))}
                                    />
                                    <button onClick={() => sendComment(p.id)} disabled={sendingId === p.id}>Send</button>
                                </div>
                            </div>
                        )
                    }
                </article >
            ))
            }
        </div >
    );
}