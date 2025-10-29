import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LinesPage from "./pages/LinesPage";
export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 12, borderBottom: "1px solid #eee" }}>
        <Link to="/" style={{ marginRight: 12 }}>RuhMetro</Link>
        <Link to="/lines">Lines</Link>
      </nav>

      <Routes>
        <Route path="/" element={<div style={{ padding: 16 }}>Home</div>} />
        <Route path="/lines" element={<LinesPage />} />
        <Route path="*" element={<div style={{ padding: 16 }}>404</div>} />
      </Routes>
    </BrowserRouter>
  );
}