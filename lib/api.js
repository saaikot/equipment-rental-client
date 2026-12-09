// lib/api.js
// One axios instance used for every call to the Express server.
// It automatically attaches the JWT, so you never write headers by hand.
import axios from "axios";

let cachedToken = null;

// Call this on logout so the old token is forgotten
export const clearToken = () => {
  cachedToken = null;
};

async function getToken() {
  if (cachedToken) return cachedToken;
  const res = await fetch("/api/token");
  if (!res.ok) return null; // not logged in
  const data = await res.json();
  cachedToken = data.token;
  return cachedToken;
}

const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL });

// Before every request: add "Authorization: Bearer <token>" if the user is logged in
api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If the server says 401 (token expired), forget the cached token so a new one is fetched
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) clearToken();
    return Promise.reject(error);
  }
);

export default api;