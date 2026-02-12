
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';

import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Packages from './pages/Packages';
import Gallery from './pages/Gallery';
import VirtualTour from './pages/VirtualTour';
import ContactUs from './pages/ContactUs';
import BookNow from './pages/BookNow';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/dashboard/UserDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import Payment from './pages/Payment';
import MyBookings from './pages/MyBookings';
import ScrollToTop from "./components/ScrollToTop";


import './index.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <main className="flex-grow-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/aboutus" element={<AboutUs />} />
              <Route path="/packages" element={<Packages />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/virtual-tour" element={<VirtualTour />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected Routes (Any logged-in user) */}
              <Route element={<PrivateRoute />}>
                <Route path="/book-now" element={<BookNow />} />
              </Route>

              {/* Protected Routes */}
              <Route element={<PrivateRoute requiredRole="ROLE_USER" />}>
                <Route path="/user/dashboard" element={<UserDashboard />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/my-bookings" element={<MyBookings />} />
              </Route>

              <Route element={<PrivateRoute requiredRole="ROLE_ADMIN" />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
