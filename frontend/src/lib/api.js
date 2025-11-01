/**
 * API Configuration
 *
 * Central configuration for all API endpoints
 * Makes it easy to change backend URL in one place
 */

// Base URL for backend API
// In production, this should come from environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

// API endpoints
export const API_ENDPOINTS = {
  INGEST: `${API_BASE_URL}/api/ingest`,
  RETRIEVE: `${API_BASE_URL}/api/retrieve`,
  GENERATE: `${API_BASE_URL}/api/generate`,
  HEALTH: `${API_BASE_URL}/health`,
};

/**
 * Generic API call helper
 * Handles common patterns: loading states, error handling, etc.
 *
 * @param {string} url - API endpoint URL
 * @param {object} options - Fetch options
 * @returns {Promise} Response data or throws error
 */
export async function apiCall(url, options = {}) {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || `HTTP ${response.status}: ${response.statusText}`);
    }

    return data;
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}

/**
 * Upload a file to the ingest endpoint
 *
 * @param {File} file - File to upload
 * @returns {Promise} Upload response
 */
export async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  return apiCall(API_ENDPOINTS.INGEST, {
    method: 'POST',
    body: formData,
  });
}

export default API_ENDPOINTS;
