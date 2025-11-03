import { useEffect, useState, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getExplorePost, getComments, addComment, ratePost } from "../../utilities/explore";
import { getPost } from "../../utilities/posts";
import { getAccessToken } from "../../utilities/auth";

export default function PostDetailPage() {
    const { id } = useParams();
    const nav = useNavigate();

    const authed = !!getAccessToken();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");

    const [commentsOpen, setCommentsOpen] = useState(true);
    const [comments, setComments] = useState([]);
    const [cText, setCText] = useState("");
    const [cSaving, setCSaving] = useState(false);

    const [myRating, setMyRating] = useState("");
    const [rSaving, setRSaving] = useState(false);

    const loadPost = useCallback(async () => {
        setLoading(true);
        setErr("");
        try {
            let p = await getExplorePost(id);
            setPost(p);
            setMyRating(p?.my_rating ? String(p.my_rating) : "");
        } catch {
            try {
                const p = await getPost(id);
                setPost(p);
                setMyRating("");
            } catch {
                setErr("Failed to load post");
            }
        } finally {
            setLoading(false);
        }
    }, [id]);

    const loadComments = useCallback(async () => {
        try {
            const list = await getComments(id);
            setComments(Array.isArray(list) ? list : []);
        } catch {
            setComments([]);
        }
    }, [id]);

    useEffect(() => {
        loadPost();
    }, [loadPost]);

    useEffect(() => {
        if (commentsOpen) loadComments();
    }, [commentsOpen, loadComments]);

    async function handleAddComment(e) {
        e.preventDefault();
        if (!cText.trim()) return;
        setCSaving(true);
        try {
            await addComment(id, cText.trim());
            setCText("");
            await loadComments();
        } finally {
            setCSaving(false);
        }
    }

    async function handleRate() {
        if (!myRating) return;
        setRSaving(true);
        try {
            await ratePost(id, Number(myRating));
            await loadPost();
        } finally {
            setRSaving(false);
        }
    }

    if (loading) return <section style={{ padding: 16 }}>Loading…</section>;
    if (err) return <section style={{ padding: 16, color: "crimson" }}>{err}</section>;
    if (!post) return <section style={{ padding: 16 }}>Post not found.</section>;

    const createdAt = post.created_at ? new Date(post.created_at).toLocaleString() : "";

    return (
        <section className="post-detail" style={{ maxWidth: 720, margin: "0 auto", padding: 16 }}>
            <header className="post-detail__head" style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div className="post-detail__avatar" style={{ width: 40, height: 40, borderRadius: "50%", background: "#555" }} />
                <div className="post-detail__meta">
                    <div className="post-detail__author" style={{ fontWeight: 600 }}>
                        {post.author || "User"}
                    </div>
                    <div className="post-detail__time" style={{ opacity: 0.8, fontSize: 14 }}>{createdAt}</div>
                </div>
            </header>

            <h1 style={{ margin: "12px 0 6px" }}>{post.title}</h1>
            {post.body && <p style={{ whiteSpace: "pre-wrap" }}>{post.body}</p>}

            {post.image && (
                <div style={{ marginTop: 10 }}>
                    <img
                        src={post.image}
                        alt=""
                        style={{ width: "100%", height: "auto", borderRadius: 8, display: "block" }}
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 720px) 100vw, 720px"
                    />
                </div>
            )}

            <div className="post-detail__links" style={{ marginTop: 10, fontSize: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
                {post.place && (
                    <Link to={`/places/${post.place.id}`} className="chip">Place: {post.place.name}</Link>
                )}
                {post.station && (
                    <span className="chip">Station: {post.station.code}</span>
                )}
                {typeof post.avg_rating === "number" && (
                    <span className="chip">⭐ {post.avg_rating.toFixed(1)}</span>
                )}
                {typeof post.comments_count === "number" && (
                    <button
                        className="chip"
                        onClick={() => setCommentsOpen((v) => !v)}
                        aria-expanded={commentsOpen}
                    >
                        💬 {post.comments_count}
                    </button>
                )}
            </div>

            {
                authed && (
                    <div className="post-detail__rate" style={{ marginTop: 12, display: "flex", gap: 8, alignItems: "center" }}>
                        <label>
                            My rating{" "}
                            <select value={myRating} onChange={(e) => setMyRating(e.target.value)}>
                                <option value="">—</option>
                                {[1, 2, 3, 4, 5].map((v) => (
                                    <option key={v} value={v}>{v}</option>
                                ))}
                            </select>
                        </label>
                        <button onClick={handleRate} disabled={rSaving || !myRating}>
                            {rSaving ? "Saving…" : "Save"}
                        </button>
                    </div>
                )
            }

            {
                commentsOpen && (
                    <div className="post-detail__comments" style={{ marginTop: 16 }}>
                        <h3 style={{ margin: "0 0 8px" }}>Comments</h3>

                        {comments.length === 0 ? (
                            <p style={{ opacity: 0.8 }}>No comments yet.</p>
                        ) : (
                            <ul style={{ display: "grid", gap: 10, listStyle: "none", padding: 0 }}>
                                {comments.map((c) => (
                                    <li key={c.id} style={{ background: "#1f1f1f", borderRadius: 8, padding: 10 }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                                            <strong>{c.author || "User"}</strong>
                                            <span style={{ opacity: 0.7, fontSize: 12 }}>
                                                {c.created_at ? new Date(c.created_at).toLocaleString() : ""}
                                            </span>
                                        </div>
                                        <div style={{ marginTop: 6, whiteSpace: "pre-wrap" }}>{c.body}</div>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {authed && (
                            <form onSubmit={handleAddComment} style={{ display: "flex", gap: 8, marginTop: 12 }}>
                                <input
                                    value={cText}
                                    onChange={(e) => setCText(e.target.value)}
                                    placeholder="Write a comment…"
                                    style={{ flex: 1, padding: "10px 12px", borderRadius: 8, border: "1px solid #333", background: "#111", color: "#fff" }}
                                />
                                <button type="submit" disabled={cSaving || !cText.trim()}>
                                    {cSaving ? "Sending…" : "Send"}
                                </button>
                            </form>
                        )}
                    </div>
                )
            }
        </section >
    );
}