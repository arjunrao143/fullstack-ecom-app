import api from './api';

export const userService = {
  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },

  updateProfile: async (userData) => {
    const response = await api.put('/users/profile', userData);
    return response.data;
  },

  updatePreferences: async (preferences) => {
    const response = await api.put('/users/preferences', preferences);
    return response.data;
  },

  changePassword: async (currentPassword, newPassword) => {
    const response = await api.put('/users/change-password', { currentPassword, newPassword });
    return response.data;
  },

  deleteAccount: async () => {
    const response = await api.delete('/users/profile');
    return response.data;
  },

  addShippingAddress: async (address) => {
    const response = await api.post('/users/addresses', address);
    return response.data;
  },

  updateShippingAddress: async (addressId, address) => {
    const response = await api.put(`/users/addresses/${addressId}`, address);
    return response.data;
  },

  deleteShippingAddress: async (addressId) => {
    const response = await api.delete(`/users/addresses/${addressId}`);
    return response.data;
  },
};

export default userService;
