const NOMINATIM_REVERSE = "https://nominatim.openstreetmap.org/reverse?format=json&zoom=16&addressdetails=1";

export async function reverseGeocode(lat, lng) {
    const url = `${NOMINATIM_REVERSE}&lat=${lat}&lon=${lng}`;
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = await res.json();
    return data?.display_name || null;
}