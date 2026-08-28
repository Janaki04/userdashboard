import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com/todos';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todoService = {
  fetchTodos: async (limit = 10) => {
    const response = await apiClient.get(`?_limit=${limit}`);
    return response.data;
  },

  createTodo: async (title) => {
    const response = await apiClient.post('', {
      title,
      completed: false,
      userId: 1,
    });
    return response.data;
  },

  updateTodo: async (id, updates) => {
    const response = await apiClient.patch(`/${id}`, updates);
    return response.data;
  },

  deleteTodo: async (id) => {
    const response = await apiClient.delete(`/${id}`);
    return response.data;
  },
};