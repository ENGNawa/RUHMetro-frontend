import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../../utilities/posts";

export default function AddPostPage() {
    const nav = useNavigate();
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [station, setStation] = useState("");
    const [place, setPlace] = useState("");
    const [image, setImage] = useState(null);
    const [rating, setRating] = useState("");
    const [saving, setSaving] = useState(false);
    const [err, setErr] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);
        setErr("");

        const form = new FormData();
        form.append("title", title);
        form.append("body", body);
        if (station) form.append("station", station);
        if (place) form.append("place", place);
        if (image) form.append("image", image);

        try {
            const post = await createPost(form);

            if (rating) {
                const rForm = new FormData();
                rForm.append("post", post.id);
                rForm.append("value", rating);
                await fetch("http://127.0.0.1:8000/api/ratings/", {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("accessToken")}`
                    },
                    body: rForm
                });
            }

            nav("/posts");
        } catch (e) {
            setErr("Failed to create post");
        } finally {
            setSaving(false);
        }
    }

    return (
        <section style={{ maxWidth: 600, margin: "0 auto", padding: 16 }}>
            <h1>Add Post</h1>
            {err && <p style={{ color: "crimson" }}>{err}</p>}

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
                <input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    required
                ></textarea>

                <input
                    placeholder="Station ID (optional)"
                    value={station}
                    onChange={(e) => setStation(e.target.value)}
                />

                <input
                    placeholder="Place ID (optional)"
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                />

                <label>Image (optional)</label>
                <input type="file" onChange={(e) => setImage(e.target.files[0])} />

                <label>Initial Rating (optional)</label>
                <select value={rating} onChange={(e) => setRating(e.target.value)}>
                    <option value="">—</option>
                    {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
                </select>

                <button disabled={saving}>
                    {saving ? "Saving..." : "Add Post"}
                </button>
            </form>
        </section>
    );
}