import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPosts, deletePost } from "../../utilities/posts";

export default function PostsPage() {
    const [items, setItems] = useState([]);
    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(true);

    async function reload() {
        try {
            setLoading(true);
            setErr("");
            const data = await getPosts();
            setItems(Array.isArray(data) ? data : []);
        } catch {
            setErr("Failed to load posts");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { reload(); }, []);
    useEffect(() => {
        const h = () => reload();
        window.addEventListener("post:dirty", h);
        return () => window.removeEventListener("post:dirty", h);
    }, []);

    async function onDelete(id) {
        if (!confirm("Delete this post?")) return;
        try {
            await deletePost(id);
            setItems((prev) => prev.filter((x) => x.id !== id));
        } catch {
            alert("Delete failed");
        }
    }

    if (loading) return <section className="posts-page"><p className="loading">Loading…</p></section>;
    if (err) return <section className="posts-page"><p className="error">{err}</p></section>;

    return (
        <section className="posts-page">
            <div className="posts-head">
                <h1>My Posts</h1>
                <Link className="btn-add" to="/posts/add">+ Add Post</Link>
            </div>

            {items.length === 0 ? (
                <p className="empty">No posts yet.</p>
            ) : (
                <ul className="post-list">
                    {items.map((p) => (
                        <li key={p.id} className="post-row">
                            <Link className="post-title" to={`/posts/${p.id}`}>{p.title}</Link>
                            <div className="post-meta">
                                <span>{new Date(p.created_at).toLocaleString()}</span>
                                {typeof p.comments_count === "number" && <span> · 💬 {p.comments_count}</span>}
                                {typeof p.avg_rating === "number" && <span> · ⭐ {p.avg_rating.toFixed(1)}</span>}
                            </div>
                            <div className="post-actions">
                                <Link className="btn" to={`/posts/${p.id}`}>Edit</Link>
                                <button className="btn danger" onClick={() => onDelete(p.id)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}