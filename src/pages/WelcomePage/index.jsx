import { Link } from "react-router-dom";
import "./style.css";
import logo from "../../assets/RUH_LOGO2.png";

export default function WelcomePage() {
    return (
        <div className="welcome-wrap">
            <div className="overlay"></div>

            <div className="content">
                <img src={logo} alt="RuhMetro" className="welcome-logo logoFade" />

                <h1 className="title">RuhMetro</h1>
                <p className="subtitle">Discover Riyadh • Find Stations • Explore Places</p>

                <Link to="/home" className="start-btn">ابدأ رحلتك</Link>
            </div>
        </div>
    );
}