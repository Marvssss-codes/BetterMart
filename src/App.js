import './App.css';
import './index.css'
import NavbarComponent from './Components/Navbar/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css'
import { lazy, Suspense } from 'react';
import Loader from './Components/Loader/Loader';
import { Routes, Route } from 'react-router-dom';
import Footer from './Components/Footer/Footer';

// ✅ use react-toastify, not react-bootstrap
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Home = lazy(() => import('./Pages/Home'));
const Cart = lazy(() => import('./Pages/Cart'));
const Shop = lazy(() => import('./Pages/Shop'))

export default function App() {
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
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop" element={<Shop/>} />
        Optional 404:
        <Route path="*" element={<div>Not Found</div>} />
      </Routes>
      <Footer />
    </Suspense>
  );
}
