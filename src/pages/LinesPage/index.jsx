import { useEffect, useState } from "react";
import { getLines } from "../../utilities/api";
import { Link } from "react-router-dom";
import "./style.css"

export default function LinesPage() {
    const [lines, setLines] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        (async () => {
            try {
                const data = await getLines();
                setLines(data);
            } catch (e) {
                setError(" Error ");
                console.error(e);
            }
        })();
    }, []);

    return (
        <section className="lines-wrap">
            <h1 className="lines-title">Lines</h1>
            {error && <div className="error">{error}</div>}
            <ul className="lines-list">
                {lines.map((l) => (
                    <li key={l.id}>
                        <Link to={`/lines/${l.id}/stations`}>
                            {l.name} ({l.code})
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}