import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import LinesPage from "./pages/LinesPage";
import StationsPage from "./pages/StationsPage";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import LineStationsPage from "./pages/LineStationPage";
import StationDetailPage from "./pages/StationDetailPage";
import LoginPage from "./pages/AuthPage/LoginPage.jsx";
import RegisterPage from "./pages/AuthPage/RegisterPage.jsx";
import Header from "./components/Header";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import PlacesPage from "./pages/PlacesPage";
import "leaflet/dist/leaflet.css";
import AddPlacePage from "./pages/PlacesPage/add";
import PlaceDetailPage from "./pages/PlacesPage/detail";
import PostsPage from "./pages/PostsPage/index";
import PostDetailPage from "./pages/PostsPage/detail";
import AddPostPage from "./pages/PostsPage/add";
import ExploreFeed from "./pages/ExplorePage/ExploreFeed";
import ExploreDetail from "./pages/ExplorePage/ExploreDetailPage";
import WelcomePage from "./pages/WelcomePage";
import "./App.css";
export default function App() {
  const location = useLocation();
  const hideHeader = location.pathname === "/";

  return (
    <>
      {!hideHeader && <Header />}

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<WelcomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/lines" element={<LinesPage />} />
        <Route path="*" element={<div style={{ padding: 16 }}>404</div>} />
        <Route path="/stations" element={<StationsPage />} />
        <Route path="/lines/:lineId/stations" element={<LineStationsPage />} />
        <Route path="/stations/:stationId" element={<StationDetailPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:id" element={<CategoryDetailPage />} />
        <Route path="/places" element={<PlacesPage />} />
        <Route path="/places/add" element={<AddPlacePage />} />
        <Route path="/places/:id" element={<PlaceDetailPage />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/posts/add" element={<AddPostPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        <Route path="/explore" element={<ExploreFeed />} />
        <Route path="/explore/:id" element={<ExploreDetail />} />

      </Routes>
    </>
  );
}