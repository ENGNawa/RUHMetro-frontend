import { useEffect, useState } from "react";
import { getLines, getMe, createLine, updateLine, deleteLine } from "../../utilities/api";
import { Link } from "react-router-dom";
import "./style.css";

export default function LinesPage() {
    const [lines, setLines] = useState([]);
    const [error, setError] = useState("");
    const [me, setMe] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const isAdmin = !!me?.is_staff;

    async function loadAll() {
        try {
            const [ldata, mdata] = await Promise.all([getLines(), getMe()]);
            setLines(Array.isArray(ldata) ? ldata : []);
            setMe(mdata);
        } catch {
            setError("Error loading lines");
        }
    }

    useEffect(() => { loadAll(); }, []);

    async function handleCreate(payload) {
        const r = await createLine(payload);
        if (r.ok) {
            setShowForm(false);
            setEditing(null);
            await loadAll();
        } else {
            alert("Create failed");
        }
    }

    async function handleUpdate(payload) {
        const r = await updateLine(editing.id, payload);
        if (r.ok) {
            setShowForm(false);
            setEditing(null);
            await loadAll();
        } else {
            alert("Update failed");
        }
    }

    async function handleDelete(id) {
        if (!confirm("Delete this line?")) return;
        const r = await deleteLine(id);
        if (r.ok) {
            setLines((prev) => prev.filter((x) => x.id !== id));
        } else {
            alert("Delete failed");
        }
    }

    function InlineForm() {
        return (
            <form
                className="line-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    const payload = {
                        code: e.target.code.value.trim(),
                        name: e.target.name.value.trim(),
                        color: e.target.color.value || "#000000",
                    };
                    editing ? handleUpdate(payload) : handleCreate(payload);
                }}
            >
                <h3 className="line-form__title">{editing ? "Edit Line" : "Add Line"}</h3>

                <div className="line-form__grid">
                    <input name="code" placeholder="Code" defaultValue={editing?.code || ""} required />
                    <input name="name" placeholder="Name" defaultValue={editing?.name || ""} required />
                    <input type="color" name="color" defaultValue={editing?.color || "#000000"} />
                </div>

                <div className="line-form__actions">
                    <button type="submit">{editing ? "Update" : "Create"}</button>
                    <button type="button" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</button>
                </div>
            </form>
        );
    }

    return (
        <section className="lines-wrap">
            <h1 className="lines-title">Lines</h1>
            {error && <div className="error">{error}</div>}

            {isAdmin && !showForm && !editing && (
                <button className="btn-add" onClick={() => { setShowForm(true); setEditing(null); }}>
                    + Add Line
                </button>
            )}
            {isAdmin && (showForm || editing) && <InlineForm />}

            <ul className="lines-list">
                {lines.map((l) => (
                    <li key={l.id} className="line-row">
                        <Link to={`/lines/${l.id} /stations`} className="line-link">
                            {l.name} ({l.code})
                        </Link>

                        {isAdmin && (
                            <span className="line-actions">
                                <button onClick={() => { setEditing(l); setShowForm(true); }}>Edit</button>
                                <button onClick={() => handleDelete(l.id)}>Delete</button>
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </section >
    );
}