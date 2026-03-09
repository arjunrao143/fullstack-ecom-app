import { useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Header } from './Header';
import { Footer } from './Footer';
import { fetchCart } from '../../features/cart/cartSlice';
import { selectIsAuthenticated } from '../../features/auth/authSlice';

export const Layout = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const hasFetchedCart = useRef(false);

  // Fetch cart when user is authenticated (only once)
  useEffect(() => {
    if (isAuthenticated && !hasFetchedCart.current) {
      dispatch(fetchCart());
      hasFetchedCart.current = true;
    } else if (!isAuthenticated) {
      hasFetchedCart.current = false;
    }
  }, [dispatch, isAuthenticated]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
