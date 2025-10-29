import "./style.css";

export default function HomePage() {
    return (
        <section className="home-wrap">
            <h1 className="home-title">RuhMetro</h1>
            <p className="home-tagline">Find your line. Find your station.</p>

            <div className="home-actions">
                <a className="btn" href="/lines">View Lines</a>
                <a className="btn" href="/stations">View Stations</a>
            </div>
        </section>
    );
}