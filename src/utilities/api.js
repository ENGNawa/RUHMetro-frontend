import { authFetch } from "./auth";
import { API_BASE } from "./config";
const BASE_URL = API_BASE;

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
export const getCategories = async () => {
    const res = await fetch(`${BASE_URL}/categories/`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
};

export const getCategory = async (id) => {
    const res = await fetch(`${BASE_URL}/categories/${id}/`);
    if (!res.ok) throw new Error("Failed to fetch category");
    return res.json();
};
// I saw the idea of URLSearchParams online and i made simple version here
// source examples:
// https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
// https://stackoverflow.com/a/1714899

function makeQuery(params = {}) {
    const searchParams = new URLSearchParams();
    Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== undefined && value !== "" && value !== null) {
            searchParams.append(key, value);
        }
    });
    return "?" + searchParams.toString();
}
export const getPlaces = async (params = {}) => {
    const qs = makeQuery(params);
    const res = await fetch(`${BASE_URL}/places/${qs}`);
    if (!res.ok) throw new Error("Failed to fetch places");
    return res.json();
};

export const createPlace = async (payload) => {
    const res = await authFetch(`${BASE_URL}/places/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Failed to create place");
    return res.json();
};