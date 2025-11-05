import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAccessToken, logoutUser, authFetch } from "../../utilities/auth";
import logo from "../../assets/RUH_LOGO2.png";
import { Bars3Icon, XMarkIcon, UserCircleIcon, ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";
import "./style.css";

export default function Header() {
    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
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
        setMenuOpen(false);
        navigate("/");
    }

    const displayName = user?.username || user?.email?.split("@")[0] || "";

    return (
        <header className="header-wrap">
            <div className="header-inner">
                <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
                    <img src={logo} alt="RuhMetro logo" className="site-logo" />
                    <span className="brand-pin" />
                    <span className="brand-text">Ruh<b>Metro</b></span>
                </Link>

                <button
                    className="hamburger"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-drawer"
                    onClick={() => setMenuOpen(v => !v)}
                >
                    {menuOpen ? <XMarkIcon className="icon-svg" /> : <Bars3Icon className="icon-svg" />}
                </button>

                <nav className="header-nav desktop-nav">
                    <NavLink to="/home" end>Home</NavLink>
                    <NavLink to="/lines">Lines</NavLink>
                    <NavLink to="/stations">Stations</NavLink>
                    <NavLink to="/categories">Categories</NavLink>
                    <NavLink to="/places">Places</NavLink>
                    {authed && <NavLink to="/posts">My Posts</NavLink>}
                </nav>

                {!authed ? (
                    <div className="header-auth desktop-auth">
                        <Link className="btn small" to="/login">Login</Link>
                        <Link className="btn small outline" to="/register">Register</Link>
                    </div>
                ) : (
                    <div className="header-user desktop-user">
                        <span className="hi-text">Hi, {displayName}</span>
                        <button className="icon" title="Profile" onClick={() => navigate("/profile")}>
                            <UserCircleIcon className="icon-svg" />
                        </button>
                        <button className="icon danger" title="Logout" onClick={handleLogout}>
                            <ArrowRightOnRectangleIcon className="icon-svg" />
                        </button>
                    </div>
                )}
            </div>
            <aside id="mobile-drawer" className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
                <nav className="drawer-nav">
                    <NavLink to="/home" end onClick={() => setMenuOpen(false)}>Home</NavLink>
                    <NavLink to="/lines" onClick={() => setMenuOpen(false)}>Lines</NavLink>
                    <NavLink to="/stations" onClick={() => setMenuOpen(false)}>Stations</NavLink>
                    <NavLink to="/categories" onClick={() => setMenuOpen(false)}>Categories</NavLink>
                    <NavLink to="/places" onClick={() => setMenuOpen(false)}>Places</NavLink>
                    {authed && <NavLink to="/posts" onClick={() => setMenuOpen(false)}>My Posts</NavLink>}
                </nav>

                <div className="drawer-footer">
                    {authed ? (
                        <>
                            <button
                                className="drawer-btn"
                                onClick={() => { setMenuOpen(false); navigate("/profile"); }}
                            >
                                <UserCircleIcon className="btn-ic" />
                                <span>Profile</span>
                            </button>

                            <button className="drawer-btn danger" onClick={handleLogout}>
                                <ArrowRightOnRectangleIcon className="btn-ic" />
                                <span>Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="drawer-btn" to="/login" onClick={() => setMenuOpen(false)}>
                                <span>Login</span>
                            </Link>
                            <Link className="drawer-btn outline" to="/register" onClick={() => setMenuOpen(false)}>
                                <span>Register</span>
                            </Link>
                        </>
                    )}
                </div>
            </aside>

            {menuOpen && <div className="hdr-backdrop" onClick={() => setMenuOpen(false)} />}
        </header >
    );
}