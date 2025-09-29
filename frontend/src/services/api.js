import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Events API
export const getEvents = async (filters = {}) => {
  const params = new URLSearchParams();
  
  if (filters.year) params.append('year', filters.year);
  if (filters.bbox) params.append('bbox', filters.bbox);
  if (filters.clans) params.append('clans', filters.clans.join(','));
  if (filters.tags) params.append('tags', filters.tags.join(','));
  
  const response = await api.get(`/events?${params.toString()}`);
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await api.post('/events', eventData);
  return response.data;
};

export const updateEvent = async (id, eventData) => {
  const response = await api.put(`/events/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  const response = await api.delete(`/events/${id}`);
  return response.data;
};

// Territories API
export const getTerritories = async (filters = {}) => {
  const params = new URLSearchParams();
  
  if (filters.year) params.append('year', filters.year);
  if (filters.bbox) params.append('bbox', filters.bbox);
  
  const response = await api.get(`/territories?${params.toString()}`);
  return response.data;
};

export default api;