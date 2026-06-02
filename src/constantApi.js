// Issue #1 fix: URLs now read from Vite env vars so they work in staging/production.
// Issue #2 fix: Sensitive credential comment removed.
// Set VITE_API_BASE and VITE_IMAGE_BASE in your .env file (see .env.example).
const constantApi = {
  baseUrl: import.meta.env.VITE_API_BASE || "http://localhost:5620/api",
  imageUrl: import.meta.env.VITE_IMAGE_BASE || "http://localhost:5620/uploads",
};

export default constantApi;