import "./style.css";
import { Link } from "react-router-dom";
import { getAccessToken } from "../../utilities/auth";

export default function HomePage() {
    const authed = !!getAccessToken();
    return (
        <section className="home-wrap">
            <h1 className="home-title">RuhMetro</h1>
            <p className="home-tagline">Find your line. Find your station.</p>

            <div className="home-actions">
                <Link className="btn" href="/lines">View Lines</Link>
                <Link className="btn" href="/stations">View Stations</Link>
            </div>
            {!authed ? (
                <div className="home-auth">
                    <p>Get started now:</p>
                    <div className="home-auth-btns">
                        <Link className="btn small" to="/login">Login</Link>
                        <Link className="btn small" to="/register">Register</Link>
                    </div>
                </div>
            ) : (
                <p className="home-welcome">You’re logged in </p>
            )}

        </section>
    );
}