// src/utilities/explore.js
import { authFetch } from "./auth";
const BASE_URL = "http://localhost:8000/api";

const toQS = (params = {}) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== "") sp.append(k, v); });
    const qs = sp.toString();
    return qs ? `?${qs}` : "";
};

export const getExplore = async (params = {}) => {
    const res = await fetch(`${BASE_URL}/explore/${toQS(params)}`);
    if (!res.ok) throw new Error("Failed to fetch explore");
    return res.json();
};

export const getExplorePost = async (id) => {
    const res = await fetch(`${BASE_URL}/explore/${id}/`);
    if (!res.ok) throw new Error("Failed to fetch post");
    return res.json();
};

export const getComments = async (postId) => {
    const res = await fetch(`${BASE_URL}/comments/${toQS({ post_id: postId })}`);
    if (!res.ok) throw new Error("Failed to fetch comments");
    return res.json();
};

export const addComment = async (postId, body) => {
    const res = await authFetch(`${BASE_URL}/comments/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ post: postId, body }),
    });

    if (!res.ok) throw new Error("Failed to add comment");
    return res.json();
};

export const ratePost = async (postId, value) => {
    const form = new FormData();
    form.append("post", String(postId));
    form.append("value", String(value));
    const res = await authFetch(`${BASE_URL}/ratings/`, { method: "POST", body: form });
    if (!res.ok) throw new Error("Failed to rate");
    return res.json();
};
export const listComments = async (postId) =>
    (await fetch(`${BASE_URL}/comments/?post_id=${postId}`)).json();

export const listRatings = async (postId) =>
    (await authFetch(`${BASE_URL}/ratings/?post_id=${postId}`)).json();

