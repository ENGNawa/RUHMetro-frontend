import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAccessToken, logoutUser, authFetch } from "../../utilities/auth";
import logo from "../../assets/RUH_LOGO.png";
import "./style.css";

export default function Header() {
    const [user, setUser] = useState(null);
    const authed = !!getAccessToken();
    const navigate = useNavigate();

    useEffect(() => {
        let cancel = false;
        async function fetchMe() {
            if (!authed) return setUser(null);
            try {
                const res = await authFetch("http://127.0.0.1:8000/api/auth/me/");
                if (!res.ok) throw new Error();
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

    const displayName = user?.username || user?.email?.split("@")[0] || "";

    return (
        <header className="header-wrap">
            <div className="header-inner">

                <Link to="/" className="header-wrap">
                    <img src={logo} alt="RuhMetro logo" className="site-logo" />
                    <span className="brand-pin" />
                    <span className="brand-text">Ruh<b>Metro</b></span>
                </Link>

                <nav className="header-nav">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/lines">Lines</NavLink>
                    <NavLink to="/stations">Stations</NavLink>
                    <NavLink to="/categories">Categories</NavLink>
                    <NavLink to="/places">Places</NavLink>
                    {authed && <NavLink to="/posts">My Posts</NavLink>}
                </nav>


                {!authed ? (
                    <div className="header-auth">
                        <Link className="btn small" to="/login">Login</Link>
                        <Link className="btn small outline" to="/register">Register</Link>
                    </div>
                ) : (
                    <div className="header-user">
                        <span className="hi-text">Hi, {displayName}</span>

                        <button
                            className="icon profile-icon"
                            title="Profile"
                            onClick={() => navigate("/profile")}
                        >
                            👤
                        </button>

                        <button
                            className="icon logout-icon"
                            title="Logout"
                            onClick={handleLogout}
                        >
                            logout
                        </button>
                    </div>
                )}

            </div>
        </header>
    );
}