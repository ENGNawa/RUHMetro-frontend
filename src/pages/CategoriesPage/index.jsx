import { useEffect, useState } from "react";
import { getCategories } from "../../utilities/api";
import { authFetch } from "../../utilities/auth";
import { Link } from "react-router-dom";
import "./style.css";
import bank from "../../assets/categories/bankIcon.png";
import salon from "../../assets/categories/salon.png";
import gym from "../../assets/categories/gym.png";
import park from "../../assets/categories/park.png";
import supermarket from "../../assets/categories/supermarket.png";
import hospital from "../../assets/categories/hospital.png";
import restaurant from "../../assets/categories/restaurant.png";
import cafe from "../../assets/categories/coffee.png";
import pharmacy from "../../assets/categories/pharm.png";
import mall from "../../assets/categories/mall.png";
const catIcons = {
    BANK: bank,
    SALON: salon,
    GYM: gym,
    PARK: park,
    MARKET: supermarket,
    HOSP: hospital,
    REST: restaurant,
    CAFE: cafe,
    PHARM: pharmacy,
    MALL: mall,
};
function getCatIcon(code) {
    return catIcons[code?.toUpperCase()] || mall; // fallback
}
export default function CategoriesPage() {
    const [list, setList] = useState([]);
    const [me, setMe] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState("");

    const isAdmin = !!me?.is_staff;

    async function reload() {
        const [rCats, rMe] = await Promise.all([
            getCategories(),
            authFetch("http://127.0.0.1:8000/api/auth/me/"),
        ]);
        setList(Array.isArray(rCats) ? rCats : []);
        setMe(rMe.ok ? await rMe.json() : null);
    }

    useEffect(() => {
        reload().catch(() => setError("Error loading categories"));
    }, []);

    async function handleCreate(payload) {
        const r = await authFetch("http://127.0.0.1:8000/api/categories/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        if (r.ok) { setShowForm(false); setEditing(null); reload(); } else alert("Create failed");
    }

    async function handleUpdate(payload) {
        const r = await authFetch(`http://127.0.0.1:8000/api/categories/${editing.id}/`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        if (r.ok) { setShowForm(false); setEditing(null); reload(); } else alert("Update failed");
    }

    async function handleDelete(id) {
        if (!confirm("Delete this categry?")) return;
        const r = await authFetch(`http://127.0.0.1:8000/api/categories/${id}/`, { method: "DELETE" });
        if (r.ok) reload(); else alert("Delete failed");
    }

    function Form() {
        return (
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    const payload = { name: e.target.name.value, code: e.target.code.value };
                    editing ? handleUpdate(payload) : handleCreate(payload);
                }}
                className="cat-form"
            >
                <h3 className="cat-form__title">{editing ? "Edit Category" : "Add Category"}</h3>
                <input name="name" defaultValue={editing?.name || ""} placeholder="Name" required />
                <input name="code" defaultValue={editing?.code || ""} placeholder="Code" required />
                <div className="cat-actions">
                    <button type="submit">{editing ? "Update" : "Create"}</button>
                    <button type="button" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</button>
                </div>
            </form>
        );
    }

    return (
        <section className="categories-page">
            <h1>Categories</h1>
            {error && <div className="error">{error}</div>}

            {isAdmin && !showForm && !editing && (
                <button onClick={() => { setShowForm(true); setEditing(null); }}>+ Add Category</button>
            )}
            {isAdmin && (showForm || editing) && <Form />}

            <ul className="cat-list">
                {list.map((c) => (
                    <li key={c.id} className="cat-row">

                        <img src={getCatIcon(c.code)} alt={c.name} className="cat-icon" />
                        <span>
                            <Link to={`/categories/${c.id}`}>{c.name}</Link>
                        </span>

                        {isAdmin && (
                            <span className="cat-actions">
                                <button onClick={() => { setEditing(c); setShowForm(true); }}>Edit</button>
                                <button onClick={() => handleDelete(c.id)}>Delete</button>
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </section >
    );
}