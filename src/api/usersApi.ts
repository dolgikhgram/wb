import axios from 'axios';
import type { User, UserFormData } from '../types/user';

const API_BASE_URL = 'https://694d89acad0f8c8e6e20e8cc.mockapi.io';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const usersApi = {
  getUsers: async (page: number = 1, limit: number = 10): Promise<User[]> => {
    const response = await api.get(`/api/v1/users?page=${page}&limit=${limit}`);
    return response.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await api.get(`/api/v1/users/${id}`);
    return response.data;
  },

  createUser: async (userData: UserFormData): Promise<User> => {
    const response = await api.post('/api/v1/users', userData);
    return response.data;
  },

  updateUser: async (id: string, userData: UserFormData): Promise<User> => {
    const response = await api.put(`/api/v1/users/${id}`, userData);
    return response.data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await api.delete(`/api/v1/users/${id}`);
  },
};

