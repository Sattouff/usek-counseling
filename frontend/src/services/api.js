import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    if (config.data && config.data.message && typeof config.data.message === 'string') {
      config.data.message = config.data.message.trim();
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage = error.response?.data?.error?.message || 'Something went wrong';
    throw new Error(errorMessage);
  }
);

export const sendMessage = async (message, sessionId) => {
  const response = await api.post('/api/chat', { message, sessionId });
  return response.data;
};

export const getChatHistory = async (sessionId) => {
  const response = await api.get(`/api/chat/history/${sessionId}`);
  return response.data;
};

export const getFaculties = async () => {
  const response = await api.get('/api/data/faculties');
  return response.data;
};

export const getPrograms = async () => {
  const response = await api.get('/api/data/programs');
  return response.data;
};

export const getCourses = async (programId) => {
  let url = '/api/data/courses';
  if (programId) {
    url += `?program_id=${programId}`;
  }
  const response = await api.get(url);
  return response.data;
};

export const getEvents = async () => {
  const response = await api.get('/api/data/events');
  return response.data;
};

export const getContacts = async () => {
  const response = await api.get('/api/data/contacts');
  return response.data;
};

export const getFaqs = async () => {
  const response = await api.get('/api/data/faqs');
  return response.data;
};
