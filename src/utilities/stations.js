import { API_BASE } from "./config";
const BASE_URL = API_BASE;

export async function getNearestStations(lat, lng, limit = 1) {
    const url = `${BASE_URL}/stations/nearest/?lat=${encodeURIComponent(lat)}&lng=${encodeURIComponent(lng)}&limit=${limit}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch nearest stations");
    return res.json();
}