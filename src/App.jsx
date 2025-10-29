import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import LinesPage from "./pages/LinesPage";
import StationsPage from "./pages/StationsPage";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import LineStationsPage from "./pages/LineStationPage";
import StationDetailPage from "./pages/StationDetailPage";
export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 12, borderBottom: "1px solid #eee" }}>
        <Link to="/" style={{ marginRight: 12 }}>RuhMetro</Link>
        <Link to="/lines">Lines</Link>
        <Link to="/stations">Station</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/lines" element={<LinesPage />} />
        <Route path="*" element={<div style={{ padding: 16 }}>404</div>} />
        <Route path="/stations" element={<StationsPage />} />
        <Route path="/lines/:lineId/stations" element={<LineStationsPage />} />
        <Route path="/stations/:stationId" element={<StationDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}