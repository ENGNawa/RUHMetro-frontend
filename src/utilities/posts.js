import { authFetch } from "./auth";
import { API_BASE } from "./config";
const BASE_URL = API_BASE;

const toQS = (params = {}) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== "") sp.append(k, v);
    });
    const qs = sp.toString();
    return qs ? `?${qs}` : "";
};

export const getPosts = async (params = {}) => {
    const res = await authFetch(`${BASE_URL}/posts/${toQS(params)}`);
    if (!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
};

export const getPost = async (id) => {
    const res = await authFetch(`${BASE_URL}/posts/${id}/`);
    if (!res.ok) throw new Error("Failed to fetch post");
    return res.json();
};

export const createPost = async (formData) => {
    const res = await authFetch(`${BASE_URL}/posts/`, { method: "POST", body: formData });
    if (!res.ok) throw new Error("Failed to create post");
    return res.json();
};

export const updatePost = async (id, formData) => {
    const res = await authFetch(`${BASE_URL}/posts/${id}/`, { method: "PUT", body: formData });
    if (!res.ok) throw new Error("Failed to update post");
    return res.json();
};

export const deletePost = async (id) => {
    const res = await authFetch(`${BASE_URL}/posts/${id}/`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete post");
    return true;
};