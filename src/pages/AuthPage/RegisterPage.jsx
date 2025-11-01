import { useState } from "react";
import { registerUser } from "../../utilities/auth";

export default function RegisterPage() {
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setMsg("");
        try {
            const data = await registerUser(form);
            setMsg("✅ Account created! You can login now.");
            // اختياري: توجيه تلقائي
            setTimeout(() => (window.location.href = "/login"), 800);
        } catch (err) {
            setMsg(`${err.message}`);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section style={{ padding: 16, maxWidth: 420 }}>
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <label style={{ display: "block", marginTop: 8 }}>
                    Username
                    <input
                        type="text"
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                        required
                        style={{ width: "100%", padding: 8 }}
                    />
                </label>

                <label style={{ display: "block", marginTop: 8 }}>
                    Email
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        style={{ width: "100%", padding: 8 }}
                    />
                </label>

                <label style={{ display: "block", marginTop: 8 }}>
                    Password
                    <input
                        type="password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                        minLength={6}
                        style={{ width: "100%", padding: 8 }}
                    />
                </label>

                <button type="submit" disabled={loading} style={{ marginTop: 12, padding: "8px 16px" }}>
                    {loading ? "Creating..." : "Create Account"}
                </button>
            </form>

            {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
        </section>
    );
}