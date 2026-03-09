import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, setPage, selectFilters, selectPage } from '../../features/products/productsSlice';
import { ProductCard } from '../../components/products/ProductCard';
import { Loader } from '../../components/common/Loader';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);
  const page = useSelector(selectPage);

  const { data, isLoading } = useProducts({ ...filters, page });

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    
    if (category) {
      dispatch(setFilters({ category }));
    }
    
    if (search) {
      dispatch(setFilters({ search }));
    }
  }, [searchParams, dispatch]);

  const handleFilterChange = (key, value) => {
    dispatch(setFilters({ [key]: value }));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Products</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-md sticky top-20">
            <h3 className="font-semibold text-lg mb-4">Filters</h3>
            
            {/* Category Filter */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full input-field"
              >
                <option value="">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Books">Books</option>
                <option value="Home & Garden">Home & Garden</option>
                <option value="Sports">Sports</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Price Range (₹)</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  defaultValue={filters.minPrice}
                  onChange={(e) => {
                    const value = e.target.value;
                    clearTimeout(window.priceMinTimeout);
                    window.priceMinTimeout = setTimeout(() => {
                      handleFilterChange('minPrice', value);
                    }, 500);
                  }}
                  className="w-1/2 input-field"
                />
                <input
                  type="number"
                  placeholder="Max"
                  defaultValue={filters.maxPrice}
                  onChange={(e) => {
                    const value = e.target.value;
                    clearTimeout(window.priceMaxTimeout);
                    window.priceMaxTimeout = setTimeout(() => {
                      handleFilterChange('maxPrice', value);
                    }, 500);
                  }}
                  className="w-1/2 input-field"
                />
              </div>
            </div>

            {/* Sort */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Sort By</label>
              <select
                value={filters.sort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
                className="w-full input-field"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <Loader />
          ) : (
            <>
              <div className="mb-4 text-gray-600">
                Showing {data?.products?.length || 0} of {data?.total || 0} products
              </div>
              
              {data?.products?.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 px-4">
                  <div className="text-center max-w-md">
                    <div className="mb-6">
                      <svg
                        className="mx-auto h-24 w-24 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      No Products Found
                    </h3>
                    <p className="text-gray-500 mb-6">
                      We couldn't find any products matching your search criteria. Try adjusting your filters or search terms.
                    </p>
                    <button
                      onClick={() => {
                        dispatch(setFilters({}));
                        dispatch(setPage(1));
                      }}
                      className="btn-primary"
                    >
                      Clear All Filters
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data?.products?.map((product, index) => (
                      <ProductCard key={product._id} product={product} priority={index < 3} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {data?.pages > 1 && (
                    <div className="flex justify-center mt-8 space-x-2">
                      {Array.from({ length: data.pages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => dispatch(setPage(pageNum))}
                          className={`px-4 py-2 rounded ${
                            page === pageNum
                              ? 'bg-primary-600 text-white'
                              : 'bg-gray-200 hover:bg-gray-300'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
