// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

// Centralized fetch wrapper with API key authentication
const apiFetch = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      console.error(`API Error: ${response.status}`, data);
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// User API functions
export const getUsers = async () => {
  return await apiFetch('/api/users', {
    method: 'GET',
  });
};

export const createUser = async (data) => {
  return await apiFetch('/api/users', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

// Task API functions
export const getTasks = async () => {
  return await apiFetch('/api/tasks', {
    method: 'GET',
  });
};

export const createTask = async (data) => {
  return await apiFetch('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const updateTask = async (id, data) => {
  return await apiFetch(`/api/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const moveTaskStage = async (id, data) => {
  return await apiFetch(`/api/tasks/${id}/move-stage`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
};

