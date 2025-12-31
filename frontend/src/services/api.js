import axios from 'axios';

const API_URL = 'http://localhost:5000/api/todos';

export const todoAPI = {
    // Get all todos with pagination and filters
    getTodos: async (page = 1, limit = 10, filters = {}) => {
        const params = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
            ...filters
        });
        const response = await axios.get(`${API_URL}?${params}`);
        return response.data;
    },

    // Get single todo
    getTodoById: async (id) => {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    },

    // Create new todo
    createTodo: async (todoData) => {
        const response = await axios.post(API_URL, todoData);
        return response.data;
    },

    // Update todo
    updateTodo: async (id, todoData) => {
        const response = await axios.put(`${API_URL}/${id}`, todoData);
        return response.data;
    },

    // Delete todo
    deleteTodo: async (id) => {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    },

    // Toggle todo completion
    toggleTodo: async (id) => {
        const response = await axios.patch(`${API_URL}/${id}/toggle`);
        return response.data;
    }
};
