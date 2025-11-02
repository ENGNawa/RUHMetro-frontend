import { authFetch } from "./auth";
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
export const getMe = async () => {
    const res = await authFetch(`${BASE_URL}/auth/me/`);
    if (!res.ok) return null;
    return res.json();
};

export const createLine = async (payload) => {
    return authFetch(`${BASE_URL}/lines/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
};

export const updateLine = async (id, payload) => {
    return authFetch(`${BASE_URL}/lines/${id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
};

export const deleteLine = async (id) => {
    return authFetch(`${BASE_URL}/lines/${id}/`, { method: "DELETE" });
};

export const createStation = async (payload, authFetch) => {
    const res = await authFetch(`${BASE_URL}/stations/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to create station");
    return res.json();
};

export const updateStation = async (id, payload, authFetch) => {
    const res = await authFetch(`${BASE_URL}/stations/${id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to update station");
    return res.json();
};

export const deleteStation = async (id, authFetch) => {
    const res = await authFetch(`${BASE_URL}/stations/${id}/`, {
        method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete station");
    return true;
};