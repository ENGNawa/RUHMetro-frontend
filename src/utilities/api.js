const BASE_URL = "http://localhost:8000/api";

export const getLines = async () => {
    const res = await fetch(`${BASE_URL}/lines/`);
    if (!res.ok) throw new Error("Failed to fetch lines");
    return res.json();
};
export const getStations = async () => {
    const res = await fetch(`${BASE_URL}/stations/`);
    if (!res.ok) throw new Error("Failed to fetch stations");
    return res.json();
};
export const getNearestStation = async (lat, lng, limit = 1) => {
    const res = await fetch(`${BASE_URL}/stations/nearest?lat=${lat}&lng=${lng}`);
    if (!res.ok) throw new Error("Failed to fetch nearest station");
    return res.json();
};
export const getStationsByLine = async (lineId) => {
    const res = await fetch(`${BASE_URL}/lines/${lineId}/stations/`);
    if (!res.ok) throw new Error('Failed to fetch line stations');
    return res.json();
};