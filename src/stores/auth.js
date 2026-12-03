
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import api from '../services/api';

export const useAuthStore = defineStore('auth', () => {

    // State
    const user = ref(
        JSON.parse(localStorage.getItem('user') || 'null')
    );

    const token = ref(localStorage.getItem('token') || null);

    const role = computed(() => user.value?.role || null);

    const isAuthenticated = computed(() => !!token.value);

    // Save authentication data
    const setAuth = (data) => {
        user.value = data.user;
        token.value = data.token;

        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);
    };

    // Register
    const register = async (formData) => {
        try {
            const response = await api.post('/register', formData);

            setAuth(response.data.data);

            return response.data;

        } catch (error) {
            throw error.response?.data || error;
        }
    };

    // Login
    const login = async (formData) => {
        try {
            const response = await api.post('/login', formData);

            setAuth(response.data.data);

            return response.data;

        } catch (error) {
            throw error.response?.data || error;
        }
    };

    // Logout
    const logout = async () => {
        try {
            await api.post('/logout');
        } catch (error) {
            console.error('Logout API error:', error);
        } finally {
            user.value = null;
            token.value = null;

            localStorage.removeItem('user');
            localStorage.removeItem('token');
        }
    };

    return {
        user,
        token,
        role,
        isAuthenticated,
        register,
        login,
        logout,
    };
});
