import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  filters: {
    category: '',
    minPrice: '',
    maxPrice: '',
    search: '',
    sort: 'newest',
  },
  page: 1,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.page = 1; // Reset to first page when filters change
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.page = 1;
    },
  },
});

export const { setFilters, setPage, resetFilters } = productsSlice.actions;
export default productsSlice.reducer;

export const selectFilters = (state) => state.products.filters;
export const selectPage = (state) => state.products.page;
