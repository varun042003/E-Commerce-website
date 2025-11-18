export const environment = {
  production: false,
  // At runtime the index.html sets window.API_URL to point to the backend
  apiUrl: (window as any).API_URL || 'http://localhost:5001/api'
};
