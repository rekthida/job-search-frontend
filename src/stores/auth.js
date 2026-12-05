
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

import {
    registerAPI,
    loginAPI,
    fetchMeAPI,
    logoutAPI,
    updateProfileAPI
} from '../services/auth';

export const useAuthStore = defineStore('auth', () => {

    // State
    const user = ref(
        JSON.parse(localStorage.getItem('user') || 'null')
    );

    const token = ref(localStorage.getItem('token') || null);
    const loading = ref(false);
    const error = ref(null);

    // Getters
    const role = computed(() => user.value?.role || null);

    const isAuthenticated = computed(() => !!token.value);

    const jobSeekerProfile = computed(() =>
        user.value?.job_seeker_profile || null
    );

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
            const response = await registerAPI(formData);

            setAuth(response.data.data);

            return response.data;

        } catch (error) {
            throw error.response?.data || error;
        }
    };

    // Login
    const login = async (formData) => {
        try {
            const response = await loginAPI(formData);

            setAuth(response.data.data);

            return response.data;

        } catch (error) {
            throw error.response?.data || error;
        }
    };

    // Fetch current user
    const fetchMe = async () => {
        loading.value = true;
        error.value = null;

        try {
            const response = await fetchMeAPI();

            user.value = response.data.data.user;

            localStorage.setItem(
                'user',
                JSON.stringify(user.value)
            );

            return user.value;

        } catch (err) {
            error.value = err.response?.data?.message
                || 'Failed to fetch user information';

            throw err;

        } finally {
            loading.value = false;
        }
    };
    // Update Profile
const updateProfile = async (formData) => {
    loading.value = true;
    error.value = null;

    try {
        const response = await updateProfileAPI(formData);

        user.value = response.data.user;

        localStorage.setItem(
            'user',
            JSON.stringify(user.value)
        );

        return response;

    } catch (err) {
        error.value = err.response?.data?.message
            || 'Failed to update profile';

        throw err;

    } finally {
        loading.value = false;
    }
};

    // Logout
    const logout = async () => {
        try {
            await logoutAPI();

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
        jobSeekerProfile,
        loading,
        error,
        register,
        login,
        fetchMe,
        updateProfile,
        logout,
    };
});
