import { API_BASE } from "./config";
const AUTH_BASE = API_BASE;

export function getAccessToken() { return localStorage.getItem("accessToken"); }
export function getRefreshToken() { return localStorage.getItem("refreshToken"); }
export function setTokens({ access, refresh }) {
    if (access) localStorage.setItem("accessToken", access);
    if (refresh) localStorage.setItem("refreshToken", refresh);
}
export function clearTokens() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
}

export async function registerUser(payload) {
    const res = await fetch(`${AUTH_BASE}/auth/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return res.json();
}

export async function loginUser({ username, password }) {
    const res = await fetch(`${AUTH_BASE}/auth/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });

    let data = {};
    try { data = await res.json(); } catch { }

    if (res.ok && data.access) {
        setTokens({ access: data.access, refresh: data.refresh });
    }

    return { ok: res.ok, ...data };
}

export async function refreshAccessToken() {
    const refresh = getRefreshToken();
    if (!refresh) throw new Error("No refresh token");
    const res = await fetch(`${AUTH_BASE}/auth/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh }),
    });
    const data = await res.json();
    if (data.access) setTokens({ access: data.access });
    return data;
}

export function logoutUser() { clearTokens(); }

export async function authFetch(url, options = {}) {
    let token = getAccessToken();
    const isForm = options?.body instanceof FormData;
    const headers = {
        ...(options.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
    if (!isForm && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json";
    }
    let res = await fetch(url, { ...options, headers });
    if (res.status === 401) {
        try {
            const refreshed = await refreshAccessToken();
            if (refreshed?.access) {
                token = refreshed.access;
                const retryHeaders = {
                    ...headers, Authorization: `Bearer ${token}`
                };
                res = await fetch(url, { ...options, headers: retryHeaders });
            }
        } catch (e) {
            clearTokens();
            throw e;
        }
    }
    return res;
}