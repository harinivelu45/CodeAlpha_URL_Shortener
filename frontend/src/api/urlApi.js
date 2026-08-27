import axios from 'axios';

// Base API URL configured via environment or default to relative /api (handled via Vite proxy)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10s timeout
});

// Response interceptor for clear, actionable error messages
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let customMessage = 'An unexpected error occurred. Please try again.';

    if (error.response) {
      // Server responded with an error status code (4xx, 5xx)
      customMessage = error.response.data?.message || `Server Error (${error.response.status})`;
    } else if (error.request) {
      // Request was made but no response received
      customMessage = 'Unable to connect to the LinkForge API server. Please check if the backend is running.';
    } else {
      customMessage = error.message;
    }

    const enhancedError = new Error(customMessage);
    enhancedError.original = error;
    enhancedError.status = error.response?.status;
    return Promise.reject(enhancedError);
  }
);

/**
 * Shorten a new URL
 * @param {Object} payload - { originalUrl, customCode, title }
 */
export const shortenUrl = async ({ originalUrl, customCode, title }) => {
  const response = await apiClient.post('/urls', {
    originalUrl,
    customCode: customCode ? customCode.trim() : undefined,
    title: title ? title.trim() : undefined,
  });
  return response.data;
};

/**
 * Fetch all shortened URLs (sorted newest first)
 */
export const getAllUrls = async () => {
  const response = await apiClient.get('/urls');
  return response.data;
};

/**
 * Fetch details for a specific shortcode
 * @param {string} shortCode 
 */
export const getUrlInfo = async (shortCode) => {
  const response = await apiClient.get(`/urls/${encodeURIComponent(shortCode)}`);
  return response.data;
};

/**
 * Delete a shortened URL by ID or shortCode
 * @param {string} id 
 */
export const deleteUrl = async (id) => {
  const response = await apiClient.delete(`/urls/${encodeURIComponent(id)}`);
  return response.data;
};

/**
 * Fetch high-level analytics summary
 */
export const getAnalytics = async () => {
  const response = await apiClient.get('/analytics');
  return response.data;
};

/**
 * Check backend health status
 */
export const checkHealth = async () => {
  const response = await apiClient.get('/health');
  return response.data;
};

export default apiClient;
