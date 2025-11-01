// src/pages/AuthPage/LoginPage.jsx
import { useState } from "react";
import { loginUser } from "../../utilities/auth";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const result = await loginUser({ username, password });

        if (result.ok && result.access) {
            alert("Login successful!");
            window.location.href = "/"; // أو navigate("/")
        } else {
            setError("Invalid credentials");
        }
    }

    return (
        <section style={{ padding: 16 }}>
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Username:
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </label>
                <br />
                <label>
                    Password:
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </label>
                <br />
                <button type="submit">Login</button>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </section>
    );
}