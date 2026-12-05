
import api from './api';

// Register
export const registerAPI = (formData) => {
    return api.post('/register', formData);
};

// Login
export const loginAPI = (formData) => {
    return api.post('/login', formData);
};

// Get authenticated user
export const fetchMeAPI = () => {
    return api.get('/me');
};
// UPDATE PROFILE
export const updateProfileAPI = async (formData) => {
    const response = await api.put('/profile', formData)
    return response.data
}

// Logout
export const logoutAPI = () => {
    return api.post('/logout');
};
