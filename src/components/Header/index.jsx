import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAccessToken, logoutUser, authFetch } from "../../utilities/auth";
import "./style.css";

export default function Header() {
    const [user, setUser] = useState(null);
    const authed = !!getAccessToken();
    const navigate = useNavigate();

    useEffect(() => {
        let cancel = false;
        async function fetchMe() {
            if (!authed) { setUser(null); return; }
            try {
                const res = await authFetch("http://127.0.0.1:8000/api/auth/me/");
                if (!res.ok) throw new Error("FAIL");
                const data = await res.json();
                if (!cancel) setUser(data);
            } catch {
                setUser(null);
            }
        }
        fetchMe();
        return () => { cancel = true; };
    }, [authed]);

    function handleLogout() {
        logoutUser();
        setUser(null);
        navigate("/");
    }

    const displayName = user?.username || user?.email || "";
    const initials = displayName.slice(0, 2).toUpperCase();

    return (
        <header className="header-wrap">
            <Link to="/" className="header-logo">RuhMetro</Link>

            <nav className="header-nav">
                <Link to="/lines">Lines</Link>
                <Link to="/stations">Stations</Link>
            </nav>

            {!authed ? (
                <div className="header-auth">
                    <Link to="/login" className="btn small">Login</Link>
                    <Link to="/register" className="btn small">Register</Link>
                </div>
            ) : (
                <div className="header-user">
                    <div className="header-avatar">{initials}</div>
                    <span className="header-name">{displayName}</span>
                    <button onClick={handleLogout} className="btn small outline">Logout</button>
                </div>
            )}
        </header>
    );
}