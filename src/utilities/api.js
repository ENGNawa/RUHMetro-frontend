const BASE_URL = "http://localhost:8000/api";

export const getLines = async () => {
    const res = await fetch(`${BASE_URL}/lines/`);
    if (!res.ok) throw new Error("Failed to fetch lines");
    return res.json();
};
