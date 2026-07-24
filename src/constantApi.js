// Issue #1 fix: URLs now read from Vite env vars so they work in staging/production.
// Issue #2 fix: Sensitive credential comment removed.
// Set VITE_API_BASE and VITE_IMAGE_BASE in your .env file (see .env.example).
const constantApi = {
  baseUrl: (import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_BASE || "http://localhost:5000/api").replace(/\/+$/, ""),
  imageUrl: import.meta.env.VITE_IMAGE_BASE || (import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '/uploads') : "http://localhost:5000/uploads"),
};

export default constantApi;