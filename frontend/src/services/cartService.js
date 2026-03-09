import api from './api';

export const cartService = {
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data;
  },

  addToCart: async (productId, quantity) => {
    const response = await api.post('/cart', { productId, quantity });
    return response.data;
  },

  updateCartItem: async (itemId, quantity) => {
    const response = await api.put(`/cart/${itemId}`, { quantity });
    return response.data;
  },

  removeFromCart: async (itemId) => {
    const response = await api.delete(`/cart/${itemId}`);
    return response.data;
  },

  clearCart: async () => {
    const response = await api.delete('/cart');
    return response.data;
  },

  // Sync local cart to backend
  syncCart: async (cartItems) => {
    try {
      // Clear backend cart first
      await api.delete('/cart').catch(() => {});
      
      // Add each item to backend cart
      for (const item of cartItems) {
        await api.post('/cart', {
          productId: item.product._id,
          quantity: item.quantity,
        });
      }
      
      return true;
    } catch (error) {
      console.error('Error syncing cart:', error);
      throw error;
    }
  },
};

export default cartService;
