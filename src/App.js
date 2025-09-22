// src/App.js
import './App.css';
import './index.css';
import NavbarComponent from './Components/Navbar/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import { lazy, Suspense } from 'react';
import Loader from './Components/Loader/Loader';
import { Routes, Route } from 'react-router-dom';
import Footer from './Components/Footer/Footer';

// ✅ use react-toastify, not react-bootstrap
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// 👇 auth & pages
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import RequireAuth from './auth/RequireAuth';
import Checkout from './Pages/Checkout';

// 👇 NEW: per-user cart persistence hook
import usePersistCart from './Hooks/usePersistCart';

// Lazy-loaded pages
const Home = lazy(() => import('./Pages/Home'));
const Cart = lazy(() => import('./Pages/Cart'));
const Shop = lazy(() => import('./Pages/Shop'));

export default function App() {
  // Mount once; keeps cart in sync (guest vs user)
  usePersistCart();

  return (
    <Suspense fallback={<Loader />}>
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <NavbarComponent />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop" element={<Shop />} />

        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected route */}
        <Route
          path="/checkout"
          element={
            <RequireAuth>
              <Checkout />
            </RequireAuth>
          }
        />

        {/* Optional 404 */}
        <Route path="*" element={<div>Not Found</div>} />
      </Routes>

      <Footer />
    </Suspense>
  );
}
