import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getExplorePost, getComments, addComment, ratePost } from "../../utilities/explore";
import { getAccessToken } from "../../utilities/auth";

export default function ExploreDetail() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState("");
    const [rating, setRating] = useState("");
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");
    const authed = !!getAccessToken();

    async function loadData() {
        try {
            setErr("");
            setLoading(true);
            const [p, c] = await Promise.all([
                getExplorePost(id),
                getComments(id)
            ]);
            setPost(p || null);
            setComments(Array.isArray(c) ? c : []);
            setRating(p?.my_rating ? String(p.my_rating) : "");
        } catch {
            setErr("Failed to load post");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { loadData(); }, [id]);

    async function handleComment(e) {
        e.preventDefault();
        if (!commentText.trim()) return;
        try {
            await addComment(post.id, commentText);
            setCommentText("");
            loadData();
        } catch { }
    }

    async function handleRating() {
        if (!rating) return;
        try {
            await ratePost(post.id, Number(rating));
            loadData();
        } catch { }
    }

    if (loading) return <div>Loading…</div>;
    if (err) return <div>{err}</div>;
    if (!post) return <div>Post not found</div>;

    return (
        <div>
            <Link to="/explore">← Back</Link>

            <h1>{post.title}</h1>

            {post.image && (
                <img
                    src={post.image}
                    alt=""
                />
            )}

            <p>{post.body}</p>

            <div>
                {post.author ?? "User"} • {new Date(post.created_at).toLocaleString()}
            </div>

            <div>
                {post.avg_rating != null && <span>⭐ {post.avg_rating.toFixed(1)}</span>}
                {post.comments_count != null && <span> 💬 {post.comments_count}</span>}
            </div>

            {authed && (
                <div>
                    <select value={rating} onChange={(e) => setRating(e.target.value)}>
                        <option value="">—</option>
                        {[1, 2, 3, 4, 5].map(v => (
                            <option key={v} value={v}>{v}</option>
                        ))}
                    </select>
                    <button onClick={handleRating}>Rate</button>
                </div>
            )}

            <h3>Comments</h3>
            <ul>
                {comments.map(c => (
                    <li key={c.id}>
                        <b>{c.author ?? "User"}:</b> {c.body}
                    </li>
                ))}
            </ul>

            {authed && (
                <form onSubmit={handleComment}>
                    <input
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Write a comment…"
                    />
                    <button type="submit">Send</button>
                </form>
            )}
        </div>
    );
}