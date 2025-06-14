// Default environment - used as fallback
const baseUrl = 'localhost:5000';

export const environment = {
  production: false,    // Set to true when deploying to production
  backendUrl: `http://${baseUrl}` // URL of the backend
};