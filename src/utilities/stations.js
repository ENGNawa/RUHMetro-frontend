const BASE_URL = "http://127.0.0.1:8000/api";

export async function getNearestStations(lat, lng, limit = 1) {
    const url = `${BASE_URL}/stations/nearest/?lat=${encodeURIComponent(lat)}&lng=${encodeURIComponent(lng)}&limit=${limit}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch nearest stations");
    return res.json();
}